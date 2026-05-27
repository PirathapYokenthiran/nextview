<?php

use App\Models\Page;
use App\Models\PageSection;
use App\Models\Section;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (
            ! Schema::hasTable('setup_guide_section_settings')
            || ! Schema::hasTable('setup_guide_section_items')
            || ! class_exists(Page::class)
            || ! class_exists(Section::class)
            || ! class_exists(PageSection::class)
        ) {
            return;
        }

        $page = Page::where('slug', 'setup-guide')->first();
        if (! $page) {
            return;
        }

        $sections = Section::with('contents')
            ->where('page_id', $page->id)
            ->whereIn('key', ['hero', 'steps', 'android_section', 'cta_banner'])
            ->get();

        foreach ($sections as $normalizedSection) {
            $pageSectionId = PageSection::where('page_id', $page->id)
                ->where('key', $normalizedSection->key)
                ->value('id');

            if (! $pageSectionId) {
                continue;
            }

            $content = $normalizedSection->toContentArray();

            DB::table('setup_guide_section_settings')->updateOrInsert(
                ['page_section_id' => $pageSectionId],
                [
                    'section_key' => $normalizedSection->key,
                    'title' => $this->nullableString($content['title'] ?? null),
                    'body_text' => $this->nullableText($normalizedSection->key === 'hero' ? ($content['paragraph1'] ?? null) : null),
                    'image_path' => $this->nullableString(
                        $normalizedSection->key === 'hero'
                            ? ($content['deviceImage'] ?? null)
                            : ($normalizedSection->key === 'cta_banner' ? ($content['backgroundImage'] ?? null) : null)
                    ),
                    'image_alt' => $this->nullableString($normalizedSection->key === 'hero' ? ($content['deviceImageAlt'] ?? null) : null),
                    'subtitle' => $this->nullableText($normalizedSection->key === 'cta_banner' ? ($content['subtitle'] ?? null) : null),
                    'cta_text' => $this->nullableString($normalizedSection->key === 'cta_banner' ? ($content['ctaText'] ?? null) : null),
                    'cta_url' => $this->nullableString($normalizedSection->key === 'cta_banner' ? ($content['ctaUrl'] ?? null) : null),
                    'download_url' => $this->nullableString($normalizedSection->key === 'android_section' ? ($content['downloadUrl'] ?? null) : null),
                    'updated_at' => now(),
                    'created_at' => now(),
                ]
            );

            $setting = DB::table('setup_guide_section_settings')
                ->where('page_section_id', $pageSectionId)
                ->first();
            if (! $setting) {
                continue;
            }

            DB::table('setup_guide_section_items')
                ->where('setup_guide_section_setting_id', $setting->id)
                ->delete();

            if ($normalizedSection->key === 'steps') {
                $items = is_array($content['items'] ?? null) ? $content['items'] : [];
                foreach ($items as $index => $item) {
                    if (! is_array($item)) {
                        continue;
                    }
                    DB::table('setup_guide_section_items')->insert([
                        'setup_guide_section_setting_id' => $setting->id,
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
            } elseif ($normalizedSection->key === 'android_section') {
                $steps = is_array($content['steps'] ?? null) ? $content['steps'] : [];
                foreach ($steps as $index => $text) {
                    $stepText = trim((string) $text);
                    if ($stepText === '') {
                        continue;
                    }
                    DB::table('setup_guide_section_items')->insert([
                        'setup_guide_section_setting_id' => $setting->id,
                        'item_type' => 'android_step',
                        'sort_order' => (int) $index,
                        'title' => null,
                        'description' => null,
                        'image_path' => null,
                        'text' => $stepText,
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }
    }

    public function down(): void
    {
        // Data sync migration: no-op on rollback.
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

