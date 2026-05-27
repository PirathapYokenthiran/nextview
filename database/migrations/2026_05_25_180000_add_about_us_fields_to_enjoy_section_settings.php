<?php

use App\Models\EnjoySectionSetting;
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
        Schema::table('enjoy_section_settings', function (Blueprint $table) {
            $table->string('image_path', 500)->nullable()->after('subtitle');
            $table->text('body_text')->nullable()->after('image_path');
            $table->string('promo_text')->nullable()->after('body_text');
            $table->string('price_box_label')->nullable()->after('promo_text');
            $table->string('price_amount')->nullable()->after('price_box_label');
            $table->string('price_label')->nullable()->after('price_amount');
            $table->string('prepaid_title')->nullable()->after('price_label');
            $table->string('prepaid_subtitle')->nullable()->after('prepaid_title');
            $table->string('prepaid_link_text')->nullable()->after('prepaid_subtitle');
            $table->string('prepaid_link_url', 500)->nullable()->after('prepaid_link_text');
        });

        if (! class_exists(PageSection::class) || ! class_exists(EnjoySectionSetting::class)) {
            return;
        }

        $aboutPage = Page::where('slug', 'about-us')->first();
        if (! $aboutPage) {
            return;
        }

        $section = PageSection::where('page_id', $aboutPage->id)->where('key', 'enjoy')->first();
        if (! $section) {
            return;
        }

        $content = $this->readContent($section);
        $setting = EnjoySectionSetting::firstOrCreate(['page_section_id' => $section->id]);

        $setting->update([
            'label' => $this->nullableString($content['label'] ?? null),
            'title' => $this->nullableString($content['title'] ?? ($content['headline'] ?? null)),
            'body_text' => $this->nullableText($content['body'] ?? ($content['description'] ?? null)),
            'image_path' => $this->nullableString($content['image'] ?? null),
            'promo_text' => $this->nullableString($content['promoText'] ?? null),
            'price_box_label' => $this->nullableString($content['priceBoxLabel'] ?? null),
            'price_amount' => $this->nullableString($content['priceAmount'] ?? null),
            'price_label' => $this->nullableString($content['priceLabel'] ?? null),
            'prepaid_title' => $this->nullableString($content['prepaidTitle'] ?? null),
            'prepaid_subtitle' => $this->nullableString($content['prepaidSubtitle'] ?? null),
            'prepaid_link_text' => $this->nullableString($content['prepaidLinkText'] ?? null),
            'prepaid_link_url' => $this->nullableString($content['prepaidLinkUrl'] ?? null),
            'cta_text' => $this->nullableString($content['ctaText'] ?? ($content['linkText'] ?? null)),
            'cta_url' => $this->nullableString($content['ctaUrl'] ?? ($content['linkUrl'] ?? null)),
        ]);
    }

    public function down(): void
    {
        Schema::table('enjoy_section_settings', function (Blueprint $table) {
            $table->dropColumn([
                'image_path',
                'body_text',
                'promo_text',
                'price_box_label',
                'price_amount',
                'price_label',
                'prepaid_title',
                'prepaid_subtitle',
                'prepaid_link_text',
                'prepaid_link_url',
            ]);
        });
    }

    private function readContent(PageSection $section): array
    {
        if (class_exists(Section::class)) {
            $normalized = Section::with('contents')
                ->where('page_id', $section->page_id)
                ->where('key', 'enjoy')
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

    private function nullableText(mixed $value): ?string
    {
        $text = trim((string) ($value ?? ''));
        return $text !== '' ? $text : null;
    }
};
