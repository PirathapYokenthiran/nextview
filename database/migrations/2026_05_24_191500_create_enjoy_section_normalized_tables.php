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
        Schema::create('enjoy_section_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->text('subtitle')->nullable();
            $table->string('cta_text', 255)->nullable();
            $table->string('cta_url', 500)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        Schema::create('enjoy_section_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('enjoy_section_setting_id')->constrained('enjoy_section_settings')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('image_path', 500)->nullable();
            $table->timestamps();
            $table->index(['enjoy_section_setting_id', 'sort_order'], 'enjoy_section_images_sort_idx');
        });

        if (! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $sections = PageSection::where('key', 'enjoy')->get();
        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', 'enjoy')
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);

            $settingId = DB::table('enjoy_section_settings')->insertGetId([
                'page_section_id' => $pageSection->id,
                'label' => $this->nullableString($content['label'] ?? ($content['name'] ?? null)),
                'title' => $this->nullableString($content['title'] ?? ($content['headline'] ?? null)),
                'subtitle' => $this->nullableText($content['subtitle'] ?? ($content['description'] ?? null)),
                'cta_text' => $this->nullableString($content['ctaText'] ?? ($content['linkText'] ?? null)),
                'cta_url' => $this->nullableString($content['ctaUrl'] ?? ($content['linkUrl'] ?? null)),
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $images = is_array($content['images'] ?? null) ? $content['images'] : [];
            foreach (array_slice($images, 0, 12) as $index => $image) {
                $path = $this->nullableString($image);
                if ($path === null) {
                    continue;
                }
                DB::table('enjoy_section_images')->insert([
                    'enjoy_section_setting_id' => $settingId,
                    'sort_order' => (int) $index,
                    'image_path' => $path,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('enjoy_section_images');
        Schema::dropIfExists('enjoy_section_settings');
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

