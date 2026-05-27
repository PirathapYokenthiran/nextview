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
        Schema::create('contact_block_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->unique()->constrained('page_sections')->cascadeOnDelete();
            $table->string('label')->nullable();
            $table->string('title')->nullable();
            $table->text('body_text')->nullable();
            $table->timestamps();
        });

        Schema::create('channel_list_search_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->unique()->constrained('page_sections')->cascadeOnDelete();
            $table->string('placeholder', 500)->nullable();
            $table->timestamps();
        });

        if (! class_exists(PageSection::class)) {
            return;
        }

        $this->backfillContactBlocks();
        $this->backfillChannelListSearch();
        $this->backfillSetupGuideIntro();
    }

    public function down(): void
    {
        Schema::dropIfExists('channel_list_search_settings');
        Schema::dropIfExists('contact_block_settings');
    }

    private function backfillContactBlocks(): void
    {
        $sections = PageSection::whereIn('key', ['contact_intro', 'form_intro'])->get();

        foreach ($sections as $section) {
            $content = $this->readContent($section);

            DB::table('contact_block_settings')->updateOrInsert(
                ['page_section_id' => $section->id],
                [
                    'label' => $this->nullableString($content['label'] ?? null),
                    'title' => $this->nullableString($content['title'] ?? ($content['headline'] ?? null)),
                    'body_text' => $this->nullableText($content['description'] ?? ($content['body'] ?? ($content['subtitle'] ?? null))),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }

    private function backfillChannelListSearch(): void
    {
        $sections = PageSection::where('key', 'search')->get();

        foreach ($sections as $section) {
            $content = $this->readContent($section);

            DB::table('channel_list_search_settings')->updateOrInsert(
                ['page_section_id' => $section->id],
                [
                    'placeholder' => $this->nullableString($content['placeholder'] ?? null),
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }

    private function backfillSetupGuideIntro(): void
    {
        if (! Schema::hasTable('setup_guide_section_settings')) {
            return;
        }

        $page = Page::where('slug', 'setup-guide')->first();
        if (! $page) {
            return;
        }

        $section = PageSection::where('page_id', $page->id)->where('key', 'intro')->first();
        if (! $section) {
            return;
        }

        $content = $this->readContent($section);

        DB::table('setup_guide_section_settings')->updateOrInsert(
            ['page_section_id' => $section->id],
            [
                'section_key' => 'intro',
                'title' => $this->nullableString($content['heading'] ?? null),
                'body_text' => $this->nullableText($content['paragraph1'] ?? null),
                'subtitle' => $this->nullableText($content['paragraph2'] ?? null),
                'image_path' => $this->nullableString($content['deviceImage'] ?? ($content['image'] ?? null)),
                'image_alt' => $this->nullableString($content['deviceImageAlt'] ?? null),
                'cta_text' => null,
                'cta_url' => null,
                'download_url' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ]
        );
    }

    private function readContent(PageSection $section): array
    {
        $raw = $section->content ?? [];
        if (is_string($raw) && trim($raw) !== '') {
            $decoded = json_decode($raw, true);

            return is_array($decoded) ? $decoded : [];
        }

        return is_array($raw) ? $raw : [];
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
