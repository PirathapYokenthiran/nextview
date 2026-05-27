<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        $welcomePage = DB::table('pages')->where('slug', 'welcome')->first();
        if (! $welcomePage) {
            return;
        }

        $defaultContent = [
            'label' => 'Enjoy Your Time',
            'title' => 'Enjoy watching now Movies, Series, Shows, Serial, Anime and More',
            'subtitle' => 'Everything you need to enjoy your time',
            'ctaText' => 'Get It Now',
            'ctaUrl' => '/buy-now',
            'images' => array_fill(0, 12, '/images/venom.jpg'),
        ];

        DB::table('page_sections')->updateOrInsert(
            ['page_id' => $welcomePage->id, 'key' => 'enjoy'],
            [
                'content' => json_encode($defaultContent),
                'order' => 7,
            ]
        );

        DB::table('sections')->updateOrInsert(
            ['page_id' => $welcomePage->id, 'key' => 'enjoy'],
            ['order' => 7]
        );

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits')
            ->update(['order' => 8]);

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits_stats')
            ->update(['order' => 9]);

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'faq')
            ->update(['order' => 10]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits')
            ->update(['order' => 8]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits_stats')
            ->update(['order' => 9]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'faq')
            ->update(['order' => 10]);
    }

    public function down(): void
    {
        $welcomePage = DB::table('pages')->where('slug', 'welcome')->first();
        if (! $welcomePage) {
            return;
        }

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'enjoy')
            ->delete();

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'enjoy')
            ->delete();

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits')
            ->update(['order' => 7]);

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits_stats')
            ->update(['order' => 8]);

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'faq')
            ->update(['order' => 9]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits')
            ->update(['order' => 7]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits_stats')
            ->update(['order' => 8]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'faq')
            ->update(['order' => 9]);
    }
};
