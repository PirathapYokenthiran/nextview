<?php

use App\Models\PageSection;
use App\Models\Section;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('our_content_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->text('body_text')->nullable();
            $table->text('secondary_text')->nullable();
            $table->string('image_path', 500)->nullable();
            $table->string('cta_text', 255)->nullable();
            $table->string('cta_url', 500)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('our_content_list_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('our_content_setting_id')->constrained('our_content_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('text', 500)->nullable();
            $table->timestamps();
            $table->index(['our_content_setting_id', 'sort_order'], 'our_content_items_sort_idx');
        });

        if (! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $sections = PageSection::where('key', 'our_content')->get();
        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', 'our_content')
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);

            $settingId = DB::table('our_content_settings')->insertGetId([
                'page_section_id' => $pageSection->id,
                'label' => $this->nullableString($content['label'] ?? ($content['name'] ?? null)),
                'title' => $this->nullableString($content['title'] ?? ($content['headline'] ?? null)),
                'body_text' => $this->nullableText($content['body'] ?? ($content['description'] ?? null)),
                'secondary_text' => $this->nullableText($content['paragraph2'] ?? ($content['subtitle'] ?? null)),
                'image_path' => $this->nullableString($content['image'] ?? null),
                'cta_text' => $this->nullableString($content['ctaText'] ?? ($content['linkText'] ?? null)),
                'cta_url' => $this->nullableString($content['ctaUrl'] ?? ($content['linkUrl'] ?? null)),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $list = is_array($content['list'] ?? null) ? $content['list'] : [];
            foreach ($list as $index => $line) {
                $text = $this->nullableString($line);
                if ($text === null) {
                    continue;
                }
                DB::table('our_content_list_items')->insert([
                    'our_content_setting_id' => $settingId,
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
        Schema::dropIfExists('our_content_list_items');
        Schema::dropIfExists('our_content_settings');
    }

    private function nullableString(mixed $value): ?string
    {
        $text = trim((string) ($value ?? ''));
        return $text !== '' ? $text : null;
    }

    private function nullableText(mixed $value): ?string
    {
        $text = trim((string) ($value ?? ''));
        return $text !== '' ? $text : null;
    }
};

