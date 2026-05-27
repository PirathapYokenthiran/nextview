<?php

use App\Models\Page;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        if (! class_exists(Page::class)) {
            return;
        }

        $page = Page::where('slug', 'welcome')->first();
        if (! $page) {
            return;
        }

        $defaultContent = [
            'label' => 'Our Content',
            'title' => 'More to Stream',
            'body' => 'With our large and comprehensive collection of TV channels, never miss your favorite sports games and TV shows. You can be the first to see your new episode.',
            'paragraph2' => 'Watch exclusive sports channels every week. Get top-rated TV customer service. Bundle your favorite services.',
            'list' => [
                '500 indian channels 4K',
                '500K new and old movies',
            ],
            'ctaText' => 'View Content List',
            'ctaUrl' => '/about-us',
            'image' => '/images/our-content-vbox.png',
        ];

        DB::table('page_sections')->updateOrInsert(
            ['page_id' => $page->id, 'key' => 'our_content'],
            ['content' => json_encode($defaultContent), 'order' => 6]
        );

        DB::table('sections')->updateOrInsert(
            ['page_id' => $page->id, 'key' => 'our_content'],
            ['order' => 6]
        );

        $reorder = [
            'benefits' => 7,
            'benefits_stats' => 8,
            'faq' => 9,
        ];

        foreach ($reorder as $key => $order) {
            DB::table('page_sections')
                ->where('page_id', $page->id)
                ->where('key', $key)
                ->update(['order' => $order]);

            DB::table('sections')
                ->where('page_id', $page->id)
                ->where('key', $key)
                ->update(['order' => $order]);
        }
    }

    public function down(): void
    {
        if (! class_exists(Page::class)) {
            return;
        }

        $page = Page::where('slug', 'welcome')->first();
        if (! $page) {
            return;
        }

        DB::table('page_sections')
            ->where('page_id', $page->id)
            ->where('key', 'our_content')
            ->delete();

        DB::table('sections')
            ->where('page_id', $page->id)
            ->where('key', 'our_content')
            ->delete();

        $reorder = [
            'benefits' => 6,
            'benefits_stats' => 7,
            'faq' => 8,
        ];

        foreach ($reorder as $key => $order) {
            DB::table('page_sections')
                ->where('page_id', $page->id)
                ->where('key', $key)
                ->update(['order' => $order]);

            DB::table('sections')
                ->where('page_id', $page->id)
                ->where('key', $key)
                ->update(['order' => $order]);
        }
    }
};

