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

        $orders = [
            'pricing_plans' => 5,
            'benefits' => 6,
            'benefits_stats' => 7,
            'faq' => 8,
        ];

        foreach ($orders as $key => $order) {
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

        $orders = [
            'benefits' => 5,
            'benefits_stats' => 6,
            'pricing_plans' => 7,
            'faq' => 8,
        ];

        foreach ($orders as $key => $order) {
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

