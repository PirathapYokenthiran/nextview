<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    private array $regionSlugs = [
        'Europe' => 'europe',
        'United Kingdom' => 'united-kingdom',
        'Australia' => 'australia',
        'Switzerland' => 'switzerland',
        'Other Countries' => 'other-countries',
    ];

    public function up(): void
    {
        if (! Schema::hasTable('coverage_cards')) {
            return;
        }

        $cards = DB::table('coverage_cards')->select('id', 'title', 'link_url')->get();

        foreach ($cards as $card) {
            $title = trim((string) ($card->title ?? ''));
            $slug = $this->regionSlugs[$title] ?? null;

            if ($slug === null && $title !== '') {
                $slug = strtolower($title) === 'other countries'
                    ? 'other-countries'
                    : Str::slug($title);
            }

            if ($slug === null) {
                continue;
            }

            DB::table('coverage_cards')->where('id', $card->id)->update([
                'link_url' => '/packages/'.$slug,
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        // No rollback needed.
    }
};
