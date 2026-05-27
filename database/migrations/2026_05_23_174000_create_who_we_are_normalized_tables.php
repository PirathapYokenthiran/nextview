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
        Schema::create('who_we_are_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->text('title')->nullable();
            $table->text('body_text')->nullable();
            $table->string('cta_text', 255)->nullable();
            $table->string('cta_url', 500)->nullable();
            $table->string('primary_image_path', 500)->nullable();
            $table->string('secondary_image_path', 500)->nullable();
            $table->string('tertiary_image_path', 500)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('who_we_are_list_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('who_we_are_setting_id')->constrained('who_we_are_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->text('text')->nullable();
            $table->timestamps();
            $table->index(['who_we_are_setting_id', 'sort_order'], 'who_we_are_list_sort_idx');
        });

        if (! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $sections = PageSection::where('key', 'who_we_are')->get();
        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', 'who_we_are')
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);
            $slug = (string) ($pageSection->page->slug ?? '');

            $settingId = DB::table('who_we_are_settings')->insertGetId([
                'page_section_id' => $pageSection->id,
                'title' => $this->nullableText($content['title'] ?? null),
                'body_text' => $this->nullableText($content['body'] ?? null),
                'cta_text' => $this->nullableString($content['ctaText'] ?? ($content['linkText'] ?? null)),
                'cta_url' => $this->nullableString($content['ctaUrl'] ?? ($content['linkUrl'] ?? null)),
                'primary_image_path' => $this->nullableString($slug === 'welcome' ? ($content['image2'] ?? null) : ($content['image1'] ?? ($content['image'] ?? null))),
                'secondary_image_path' => $this->nullableString($slug === 'welcome' ? ($content['image3'] ?? null) : ($content['image2'] ?? null)),
                'tertiary_image_path' => $this->nullableString($slug === 'welcome' ? null : ($content['image3'] ?? null)),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $items = is_array($content['list'] ?? null) ? $content['list'] : [];
            foreach ($items as $index => $text) {
                $line = trim((string) $text);
                if ($line === '') {
                    continue;
                }
                DB::table('who_we_are_list_items')->insert([
                    'who_we_are_setting_id' => $settingId,
                    'sort_order' => (int) $index,
                    'text' => $line,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('who_we_are_list_items');
        Schema::dropIfExists('who_we_are_settings');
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

