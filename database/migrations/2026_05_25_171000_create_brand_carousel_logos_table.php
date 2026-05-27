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
        Schema::create('brand_carousel_logos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->unsignedInteger('sort_order')->default(0);
            $table->string('image_path', 500)->nullable();
            $table->timestamps();

            $table->index(['page_section_id', 'sort_order'], 'brand_carousel_logos_sort_idx');
        });

        if (! class_exists(PageSection::class)) {
            return;
        }

        $sections = PageSection::where('key', 'brand_carousel')->get();

        foreach ($sections as $section) {
            $content = $this->readContent($section);
            $images = is_array($content['images'] ?? null) ? $content['images'] : [];

            foreach ($images as $index => $image) {
                $path = trim((string) $image);
                if ($path === '') {
                    continue;
                }
                DB::table('brand_carousel_logos')->insert([
                    'page_section_id' => $section->id,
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
        Schema::dropIfExists('brand_carousel_logos');
    }

    private function readContent(PageSection $section): array
    {
        if (class_exists(Section::class)) {
            $normalized = Section::with('contents')
                ->where('page_id', $section->page_id)
                ->where('key', 'brand_carousel')
                ->first();
            if ($normalized) {
                $content = $normalized->toContentArray();
                if ($content !== []) {
                    return $content;
                }
            }
        }

        $content = (array) ($section->content ?? []);
        if ($content !== []) {
            return $content;
        }

        $raw = DB::table('page_sections')->where('id', $section->id)->value('content');
        if (is_string($raw) && trim($raw) !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                return $decoded;
            }
        }

        return [];
    }
};
