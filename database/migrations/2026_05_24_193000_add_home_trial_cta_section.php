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
            'label' => 'TRIAL',
            'title' => "Start now. Don't hesitate to test our service",
            'subtitle' => 'Test account. Get full access to all channels and VOD',
            'pricePrefix' => 'free',
            'priceSuffix' => '/ 1 Days',
            'priceNote' => '1 Days Test Satisfied',
            'ctaText' => 'Test Now Our Service',
            'ctaUrl' => '/buy-now',
            'secondaryCtaText' => 'Call: +44 7473445957 For Any Enquiry',
            'secondaryCtaUrl' => 'tel:+447473445957',
            'backgroundImage' => '/images/services.png',
            'shapeImage' => '/images/shape.png',
        ];

        DB::table('page_sections')->updateOrInsert(
            ['page_id' => $welcomePage->id, 'key' => 'trial_cta'],
            [
                'content' => json_encode($defaultContent),
                'order' => 8,
            ]
        );

        DB::table('sections')->updateOrInsert(
            ['page_id' => $welcomePage->id, 'key' => 'trial_cta'],
            ['order' => 8]
        );

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits')
            ->update(['order' => 9]);

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits_stats')
            ->update(['order' => 10]);

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'faq')
            ->update(['order' => 11]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits')
            ->update(['order' => 9]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'benefits_stats')
            ->update(['order' => 10]);

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'faq')
            ->update(['order' => 11]);
    }

    public function down(): void
    {
        $welcomePage = DB::table('pages')->where('slug', 'welcome')->first();
        if (! $welcomePage) {
            return;
        }

        DB::table('page_sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'trial_cta')
            ->delete();

        DB::table('sections')
            ->where('page_id', $welcomePage->id)
            ->where('key', 'trial_cta')
            ->delete();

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
};

