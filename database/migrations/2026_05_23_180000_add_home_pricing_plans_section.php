<?php

use App\Models\Page;
use App\Models\PageSection;
use App\Models\Section;
use App\Models\SectionContent;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        if (! class_exists(Page::class) || ! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $page = Page::where('slug', 'welcome')->first();
        if (! $page) {
            return;
        }

        $pageSection = PageSection::firstOrCreate(
            [
                'page_id' => $page->id,
                'key' => 'pricing_plans',
            ],
            [
                'content' => [
                    'label' => 'Pricing Plans',
                    'title' => 'Our Affordable Pricing Plans',
                ],
                'order' => 7,
            ]
        );

        $section = Section::firstOrCreate(
            [
                'page_id' => $page->id,
                'key' => 'pricing_plans',
            ],
            [
                'order' => (int) ($pageSection->order ?? 7),
            ]
        );

        SectionContent::updateOrCreate(
            [
                'section_id' => $section->id,
                'name' => 'label',
            ],
            [
                'value' => 'Pricing Plans',
                'type' => 'string',
            ]
        );

        SectionContent::updateOrCreate(
            [
                'section_id' => $section->id,
                'name' => 'title',
            ],
            [
                'value' => 'Our Affordable Pricing Plans',
                'type' => 'string',
            ]
        );
    }

    public function down(): void
    {
        if (! class_exists(Page::class) || ! class_exists(PageSection::class) || ! class_exists(Section::class)) {
            return;
        }

        $page = Page::where('slug', 'welcome')->first();
        if (! $page) {
            return;
        }

        $pageSection = PageSection::where('page_id', $page->id)->where('key', 'pricing_plans')->first();
        if ($pageSection) {
            $pageSection->delete();
        }

        $section = Section::where('page_id', $page->id)->where('key', 'pricing_plans')->first();
        if ($section) {
            SectionContent::where('section_id', $section->id)->delete();
            $section->delete();
        }
    }
};

