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
        Schema::create('trial_cta_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('page_section_id')->constrained('page_sections')->cascadeOnDelete();
            $table->string('label', 255)->nullable();
            $table->string('title', 255)->nullable();
            $table->text('subtitle')->nullable();
            $table->string('price_prefix', 255)->nullable();
            $table->string('price_suffix', 255)->nullable();
            $table->string('price_note', 255)->nullable();
            $table->string('primary_button_text', 255)->nullable();
            $table->string('primary_button_url', 500)->nullable();
            $table->string('secondary_button_text', 255)->nullable();
            $table->string('secondary_button_url', 500)->nullable();
            $table->string('background_image_path', 500)->nullable();
            $table->string('shape_image_path', 500)->nullable();
            $table->timestamps();
            $table->unique('page_section_id');
        });

        if (! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $sections = PageSection::where('key', 'trial_cta')->get();
        foreach ($sections as $pageSection) {
            $normalized = Section::with('contents')
                ->where('page_id', $pageSection->page_id)
                ->where('key', 'trial_cta')
                ->first();
            $content = $normalized ? $normalized->toContentArray() : (array) ($pageSection->content ?? []);

            DB::table('trial_cta_settings')->insert([
                'page_section_id' => $pageSection->id,
                'label' => $this->nullableString($content['label'] ?? ($content['name'] ?? null)),
                'title' => $this->nullableString($content['title'] ?? ($content['headline'] ?? null)),
                'subtitle' => $this->nullableText($content['subtitle'] ?? ($content['description'] ?? null)),
                'price_prefix' => $this->nullableString($content['pricePrefix'] ?? null),
                'price_suffix' => $this->nullableString($content['priceSuffix'] ?? null),
                'price_note' => $this->nullableString($content['priceNote'] ?? null),
                'primary_button_text' => $this->nullableString($content['ctaText'] ?? ($content['linkText'] ?? null)),
                'primary_button_url' => $this->nullableString($content['ctaUrl'] ?? ($content['linkUrl'] ?? null)),
                'secondary_button_text' => $this->nullableString($content['secondaryCtaText'] ?? null),
                'secondary_button_url' => $this->nullableString($content['secondaryCtaUrl'] ?? null),
                'background_image_path' => $this->nullableString($content['backgroundImage'] ?? ($content['image'] ?? null)),
                'shape_image_path' => $this->nullableString($content['shapeImage'] ?? ($content['secondary_image'] ?? null)),
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('trial_cta_settings');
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

