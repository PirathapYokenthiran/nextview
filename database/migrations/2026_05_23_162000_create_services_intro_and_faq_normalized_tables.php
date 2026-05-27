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
        Schema::create('services_intro_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('services_intro_cards', function (Blueprint $table) {
            $table->id();
            $table->foreignId('services_intro_setting_id')->constrained('services_intro_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('icon', 100)->nullable();
            $table->string('title', 255)->nullable();
            $table->text('description')->nullable();
            $table->string('read_more_text', 255)->nullable();
            $table->string('read_more_url', 500)->nullable();
            $table->timestamps();
            $table->index(['services_intro_setting_id', 'sort_order'], 'svc_intro_cards_sort_idx');
        });

        Schema::create('faq_section_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->string('image_path', 500)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('faq_section_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('faq_section_setting_id')->constrained('faq_section_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('question', 500)->nullable();
            $table->text('answer')->nullable();
            $table->timestamps();
            $table->index(['faq_section_setting_id', 'sort_order'], 'faq_items_sort_idx');
        });

        if (! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $sections = PageSection::whereIn('key', ['services_intro', 'faq'])->get();

        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', $pageSection->key)
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);

            if ($pageSection->key === 'services_intro') {
                $settingId = DB::table('services_intro_settings')->insertGetId([
                    'page_section_id' => $pageSection->id,
                    'label' => $this->nullableString($content['label'] ?? null),
                    'title' => $this->nullableString($content['title'] ?? null),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $cards = is_array($content['cards'] ?? null) ? $content['cards'] : [];
                foreach ($cards as $index => $card) {
                    if (! is_array($card)) {
                        continue;
                    }
                    DB::table('services_intro_cards')->insert([
                        'services_intro_setting_id' => $settingId,
                        'sort_order' => (int) $index,
                        'icon' => $this->nullableString($card['icon'] ?? null) ?? 'live_tv',
                        'title' => $this->nullableString($card['title'] ?? null),
                        'description' => $this->nullableText($card['description'] ?? null),
                        'read_more_text' => $this->nullableString($card['readMoreText'] ?? null) ?? 'Read More',
                        'read_more_url' => $this->nullableString($card['link'] ?? null) ?? '/about-us',
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }

            if ($pageSection->key === 'faq') {
                $settingId = DB::table('faq_section_settings')->insertGetId([
                    'page_section_id' => $pageSection->id,
                    'label' => $this->nullableString($content['label'] ?? null),
                    'title' => $this->nullableString($content['title'] ?? null),
                    'image_path' => $this->nullableString($content['image'] ?? null),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);

                $items = is_array($content['items'] ?? null) ? $content['items'] : [];
                foreach ($items as $index => $item) {
                    if (! is_array($item)) {
                        continue;
                    }
                    DB::table('faq_section_items')->insert([
                        'faq_section_setting_id' => $settingId,
                        'sort_order' => (int) $index,
                        'question' => $this->nullableString($item['q'] ?? null),
                        'answer' => $this->nullableText($item['a'] ?? null),
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                }
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('faq_section_items');
        Schema::dropIfExists('faq_section_settings');
        Schema::dropIfExists('services_intro_cards');
        Schema::dropIfExists('services_intro_settings');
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

