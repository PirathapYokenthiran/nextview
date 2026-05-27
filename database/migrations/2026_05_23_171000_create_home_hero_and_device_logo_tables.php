<?php

use App\Models\Page;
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
        Schema::create('home_hero_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->text('title')->nullable();
            $table->text('subtitle')->nullable();
            $table->string('search_placeholder', 255)->nullable();
            $table->string('cta_text', 255)->nullable();
            $table->string('cta_url', 500)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('home_hero_checklist_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('home_hero_setting_id')->constrained('home_hero_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->text('text')->nullable();
            $table->timestamps();
            $table->index(['home_hero_setting_id', 'sort_order'], 'home_hero_checklist_sort_idx');
        });

        Schema::create('home_device_logos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('image_path', 500)->nullable();
            $table->timestamps();
            $table->index(['page_section_id', 'sort_order'], 'home_device_logos_sort_idx');
        });

        if (! class_exists(Page::class) || ! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $page = Page::where('slug', 'welcome')->first();
        if (! $page) {
            return;
        }

        $heroSection = PageSection::where('page_id', $page->id)->where('key', 'hero')->first();
        if ($heroSection) {
            $normalized = Section::with('contents')->where('page_id', $page->id)->where('key', 'hero')->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($heroSection->content ?? []);

            $heroId = DB::table('home_hero_settings')->insertGetId([
                'page_section_id' => $heroSection->id,
                'label' => $this->nullableString($content['label'] ?? null),
                'title' => $this->nullableText($content['title'] ?? null),
                'subtitle' => $this->nullableText($content['subtitle'] ?? null),
                'search_placeholder' => $this->nullableString($content['searchPlaceholder'] ?? null),
                'cta_text' => $this->nullableString($content['ctaText'] ?? ($content['linkText'] ?? null)),
                'cta_url' => $this->nullableString($content['ctaUrl'] ?? ($content['linkUrl'] ?? null)),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $checklist = is_array($content['checklist'] ?? null) ? $content['checklist'] : [];
            foreach ($checklist as $index => $item) {
                $text = trim((string) $item);
                if ($text === '') {
                    continue;
                }
                DB::table('home_hero_checklist_items')->insert([
                    'home_hero_setting_id' => $heroId,
                    'sort_order' => (int) $index,
                    'text' => $text,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        $logosSection = PageSection::where('page_id', $page->id)->where('key', 'device_logos')->first();
        if ($logosSection) {
            $normalized = Section::with('contents')->where('page_id', $page->id)->where('key', 'device_logos')->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($logosSection->content ?? []);
            $logos = is_array($content['logos'] ?? null) ? $content['logos'] : [];
            foreach ($logos as $index => $logo) {
                $src = trim((string) ((is_array($logo) ? ($logo['src'] ?? '') : '')));
                if ($src === '') {
                    continue;
                }
                DB::table('home_device_logos')->insert([
                    'page_section_id' => $logosSection->id,
                    'sort_order' => (int) $index,
                    'image_path' => $src,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('home_device_logos');
        Schema::dropIfExists('home_hero_checklist_items');
        Schema::dropIfExists('home_hero_settings');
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

