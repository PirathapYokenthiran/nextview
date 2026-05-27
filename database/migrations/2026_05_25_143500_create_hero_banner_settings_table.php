<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hero_banner_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->unique()->constrained('page_sections')->cascadeOnDelete();
            $table->string('label')->nullable();
            $table->string('title')->nullable();
            $table->text('subtitle')->nullable();
            $table->string('image_path')->nullable();
            $table->string('cta_text')->nullable();
            $table->string('cta_url')->nullable();
            $table->timestamps();
        });

        $rows = DB::table('page_sections')
            ->join('pages', 'pages.id', '=', 'page_sections.page_id')
            ->where('page_sections.key', 'hero')
            ->whereNotIn('pages.slug', ['welcome', 'setup-guide'])
            ->select('page_sections.id as page_section_id', 'page_sections.content')
            ->get();

        foreach ($rows as $row) {
            $raw = $row->content;
            $content = [];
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

            DB::table('hero_banner_settings')->updateOrInsert(
                ['page_section_id' => $row->page_section_id],
                [
                    'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                    'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                    'subtitle' => trim((string) ($content['subtitle'] ?? ($content['body'] ?? ($content['description'] ?? '')))) ?: null,
                    'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
                    'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                    'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('hero_banner_settings');
    }
};

