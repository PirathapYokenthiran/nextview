<?php

use App\Models\BlogHeaderSetting;
use App\Models\PageSection;
use App\Models\Section;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('blog_header_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->string('link_text', 255)->nullable();
            $table->string('link_url', 500)->nullable();
            $table->string('image_path', 500)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        if (! class_exists(PageSection::class) || ! class_exists(BlogHeaderSetting::class)) {
            return;
        }

        $sections = PageSection::where('key', 'blog_header')->get();
        foreach ($sections as $pageSection) {
            $content = $this->readContent($pageSection);
            BlogHeaderSetting::updateOrCreate(
                ['page_section_id' => $pageSection->id],
                [
                    'label' => $this->nullableString($content['label'] ?? ($content['name'] ?? null)),
                    'title' => $this->nullableString($content['title'] ?? ($content['headline'] ?? null)),
                    'link_text' => $this->nullableString($content['linkText'] ?? ($content['ctaText'] ?? null)),
                    'link_url' => $this->nullableString($content['linkUrl'] ?? ($content['ctaUrl'] ?? null)),
                    'image_path' => $this->nullableString($content['image'] ?? null),
                ]
            );
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('blog_header_settings');
    }

    private function readContent(PageSection $section): array
    {
        if (class_exists(Section::class)) {
            $normalized = Section::with('contents')
                ->where('page_id', $section->page_id)
                ->where('key', 'blog_header')
                ->first();
            if ($normalized) {
                $content = $normalized->toContentArray();
                if ($content !== []) {
                    return $content;
                }
            }
        }

        return (array) ($section->content ?? []);
    }

    private function nullableString(mixed $value): ?string
    {
        $text = trim((string) ($value ?? ''));

        return $text !== '' ? $text : null;
    }
};
