<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    private array $defaultLinks = [
        'Europe' => '/packages/europe',
        'United Kingdom' => '/packages/united-kingdom',
        'Australia' => '/packages/australia',
        'Switzerland' => '/packages/switzerland',
        'Other Countries' => '/packages/other-countries',
    ];

    public function up(): void
    {
        if (! Schema::hasTable('coverage_cards')) {
            return;
        }

        $cards = DB::table('coverage_cards')->select('id', 'title', 'link_url')->get();

        foreach ($cards as $card) {
            $title = trim((string) ($card->title ?? ''));
            $link = trim((string) ($card->link_url ?? ''));

            if ($link !== '' && $link !== '#') {
                continue;
            }

            $default = $this->defaultLinks[$title] ?? null;
            if ($default === null && $title !== '') {
                $default = '/packages/'.(strtolower($title) === 'other countries'
                    ? 'other-countries'
                    : Str::slug($title));
            }

            if ($default !== null) {
                DB::table('coverage_cards')->where('id', $card->id)->update([
                    'link_url' => $default,
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        // No rollback needed.
    }
};
