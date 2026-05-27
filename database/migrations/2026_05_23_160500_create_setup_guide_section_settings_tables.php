<?php

use App\Models\Page;
use App\Models\PageSection;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('setup_guide_section_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('section_key', 50);
            $table->string('title', 255)->nullable();
            $table->text('body_text')->nullable();
            $table->string('image_path', 500)->nullable();
            $table->string('image_alt', 500)->nullable();
            $table->text('subtitle')->nullable();
            $table->string('cta_text', 255)->nullable();
            $table->string('cta_url', 500)->nullable();
            $table->string('download_url', 2000)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
            $table->index('section_key');
        });

        Schema::create('setup_guide_section_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('setup_guide_section_setting_id')->constrained('setup_guide_section_settings')->cascadeOnDelete();
            $table->string('item_type', 40);
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('title', 255)->nullable();
            $table->text('description')->nullable();
            $table->string('image_path', 500)->nullable();
            $table->text('text')->nullable();
            $table->timestamps();
            $table->index(['setup_guide_section_setting_id', 'item_type', 'sort_order'], 'sg_items_lookup_idx');
        });

        if (! class_exists(Page::class) || ! class_exists(PageSection::class)) {
            return;
        }

        $page = Page::where('slug', 'setup-guide')->first();
        if (! $page) {
            return;
        }

        $sections = PageSection::where('page_id', $page->id)
            ->whereIn('key', ['hero', 'steps', 'android_section', 'cta_banner'])
            ->get();

        foreach ($sections as $section) {
            $content = (array) ($section->content ?? []);

            $settingId = DB::table('setup_guide_section_settings')->insertGetId([
                'page_section_id' => $section->id,
                'section_key' => $section->key,
                'title' => $this->nullableString($section->key === 'cta_banner' ? ($content['title'] ?? null) : ($content['title'] ?? null)),
                'body_text' => $this->nullableText($section->key === 'hero' ? ($content['paragraph1'] ?? null) : null),
                'image_path' => $this->nullableString(
                    $section->key === 'hero'
                        ? ($content['deviceImage'] ?? null)
                        : ($section->key === 'cta_banner' ? ($content['backgroundImage'] ?? null) : null)
                ),
                'image_alt' => $this->nullableString($section->key === 'hero' ? ($content['deviceImageAlt'] ?? null) : null),
                'subtitle' => $this->nullableText($section->key === 'cta_banner' ? ($content['subtitle'] ?? null) : null),
                'cta_text' => $this->nullableString($section->key === 'cta_banner' ? ($content['ctaText'] ?? null) : null),
                'cta_url' => $this->nullableString($section->key === 'cta_banner' ? ($content['ctaUrl'] ?? null) : null),
                'download_url' => $this->nullableString($section->key === 'android_section' ? ($content['downloadUrl'] ?? null) : null),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            if ($section->key === 'steps') {
                $items = is_array($content['items'] ?? null) ? $content['items'] : [];
                foreach ($items as $index => $item) {
                    if (! is_array($item)) {
                        continue;
                    }
                    DB::table('setup_guide_section_items')->insert([
                        'setup_guide_section_setting_id' => $settingId,
                        'item_type' => 'step_card',
                        'sort_order' => (int) $index,
                        'title' => $this->nullableString($item['title'] ?? null),
                        'description' => $this->nullableText($item['description'] ?? null),
                        'image_path' => $this->nullableString($item['image'] ?? null),
                        'text' => null,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }

            if ($section->key === 'android_section') {
                $steps = is_array($content['steps'] ?? null) ? $content['steps'] : [];
                foreach ($steps as $index => $stepText) {
                    $text = trim((string) $stepText);
                    if ($text === '') {
                        continue;
                    }
                    DB::table('setup_guide_section_items')->insert([
                        'setup_guide_section_setting_id' => $settingId,
                        'item_type' => 'android_step',
                        'sort_order' => (int) $index,
                        'title' => null,
                        'description' => null,
                        'image_path' => null,
                        'text' => $text,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('setup_guide_section_items');
        Schema::dropIfExists('setup_guide_section_settings');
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

