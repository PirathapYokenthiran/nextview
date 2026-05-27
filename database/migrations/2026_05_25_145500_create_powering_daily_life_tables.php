<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('powering_daily_life_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->unique()->constrained('page_sections')->cascadeOnDelete();
            $table->string('label')->nullable();
            $table->string('title')->nullable();
            $table->string('image_path')->nullable();
            $table->string('price_label')->nullable();
            $table->string('price_sub_label')->nullable();
            $table->string('price_amount')->nullable();
            $table->string('heading')->nullable();
            $table->text('body_text')->nullable();
            $table->string('cta_text')->nullable();
            $table->string('cta_url')->nullable();
            $table->timestamps();
        });

        Schema::create('powering_daily_life_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('powering_daily_life_setting_id')->constrained('powering_daily_life_settings')->cascadeOnDelete();
            $table->string('item_type', 20); // feature | sidebar
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('text');
            $table->timestamps();

            $table->index(['powering_daily_life_setting_id', 'item_type'], 'pdl_items_type_idx');
        });

        $sections = DB::table('page_sections')
            ->where('key', 'powering_daily_life')
            ->select('id', 'content')
            ->get();

        foreach ($sections as $section) {
            $content = [];
            $raw = $section->content;
            if (is_string($raw) && trim($raw) !== '') {
                $decoded = json_decode($raw, true);
                if (is_array($decoded)) {
                    $content = $decoded;
                }
            } elseif (is_array($raw)) {
                $content = $raw;
            } elseif (is_object($raw)) {
                $content = (array) $raw;
            }

            $settingId = DB::table('powering_daily_life_settings')->insertGetId([
                'page_section_id' => $section->id,
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
                'price_label' => trim((string) ($content['priceLabel'] ?? '')) ?: null,
                'price_sub_label' => trim((string) ($content['priceSubLabel'] ?? '')) ?: null,
                'price_amount' => trim((string) ($content['priceAmount'] ?? '')) ?: null,
                'heading' => trim((string) ($content['heading'] ?? '')) ?: null,
                'body_text' => trim((string) ($content['body'] ?? ($content['description'] ?? ''))) ?: null,
                'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $features = is_array($content['list'] ?? null) ? $content['list'] : [];
            foreach ($features as $index => $line) {
                $text = trim((string) $line);
                if ($text === '') {
                    continue;
                }
                DB::table('powering_daily_life_items')->insert([
                    'powering_daily_life_setting_id' => $settingId,
                    'item_type' => 'feature',
                    'sort_order' => (int) $index,
                    'text' => $text,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            $sidebar = is_array($content['sidebarItems'] ?? null) ? $content['sidebarItems'] : [];
            foreach ($sidebar as $index => $line) {
                $text = trim((string) $line);
                if ($text === '') {
                    continue;
                }
                DB::table('powering_daily_life_items')->insert([
                    'powering_daily_life_setting_id' => $settingId,
                    'item_type' => 'sidebar',
                    'sort_order' => (int) $index,
                    'text' => $text,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('powering_daily_life_items');
        Schema::dropIfExists('powering_daily_life_settings');
    }
};

