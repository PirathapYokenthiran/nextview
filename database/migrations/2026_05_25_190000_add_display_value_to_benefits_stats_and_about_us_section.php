<?php

use App\Models\BenefitsStatsItem;
use App\Models\BenefitsStatsSetting;
use App\Models\Page;
use App\Models\PageSection;
use App\Models\Section;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const DEFAULT_STATS = [
        ['target' => 5, 'display' => '5+', 'label' => 'YEARS OF EXPERIENCE'],
        ['target' => 100, 'display' => '100GB', 'label' => 'BANDWIDTH CAPACITY'],
        ['target' => 1000, 'display' => '1K', 'label' => 'TV CHANNELS'],
        ['target' => 99, 'display' => '99%', 'label' => 'UPTIME GUARANTEE'],
        ['target' => 50000, 'display' => '50K+', 'label' => 'SATISFIED CLIENTS'],
    ];

    public function up(): void
    {
        Schema::table('benefits_stats_items', function (Blueprint $table) {
            $table->string('display_value', 64)->nullable()->after('target_value');
        });

        if (! class_exists(BenefitsStatsItem::class)) {
            return;
        }

        BenefitsStatsItem::query()
            ->orderBy('benefits_stats_setting_id')
            ->orderBy('sort_order')
            ->get()
            ->groupBy('benefits_stats_setting_id')
            ->each(function ($items) {
                foreach ($items->values() as $index => $item) {
                    if (trim((string) ($item->display_value ?? '')) !== '') {
                        continue;
                    }
                    $item->update([
                        'display_value' => $this->formatDisplayValue(
                            (float) ($item->target_value ?? 0),
                            (int) $index
                        ),
                    ]);
                }
            });

        if (! class_exists(Page::class) || ! class_exists(PageSection::class)) {
            return;
        }

        $aboutPage = Page::where('slug', 'about-us')->first();
        if (! $aboutPage) {
            return;
        }

        $section = PageSection::where('page_id', $aboutPage->id)->where('key', 'benefits_stats')->first();
        if (! $section) {
            $section = PageSection::create([
                'page_id' => $aboutPage->id,
                'key' => 'benefits_stats',
                'order' => 7,
                'content' => ['stats' => array_map(fn ($row) => [
                    'target' => $row['target'],
                    'displayValue' => $row['display'],
                    'label' => $row['label'],
                ], self::DEFAULT_STATS)],
            ]);
        }

        $setting = BenefitsStatsSetting::firstOrCreate(['page_section_id' => $section->id]);
        if ($setting->items()->count() === 0) {
            foreach (self::DEFAULT_STATS as $index => $row) {
                BenefitsStatsItem::create([
                    'benefits_stats_setting_id' => $setting->id,
                    'sort_order' => $index,
                    'target_value' => $row['target'],
                    'display_value' => $row['display'],
                    'label' => $row['label'],
                ]);
            }
        }

        if (class_exists(Section::class)) {
            $normalized = Section::updateOrCreate(
                ['page_id' => $aboutPage->id, 'key' => 'benefits_stats'],
                ['order' => 7]
            );
            DB::table('section_contents')->where('section_id', $normalized->id)->delete();
            $stats = $setting->items()->orderBy('sort_order')->get();
            if ($stats->isEmpty()) {
                $stats = collect(self::DEFAULT_STATS)->map(fn ($row, $index) => (object) [
                    'target_value' => $row['target'],
                    'display_value' => $row['display'],
                    'label' => $row['label'],
                    'sort_order' => $index,
                ]);
            }
            DB::table('section_contents')->insert([
                'section_id' => $normalized->id,
                'name' => 'stats',
                'value' => json_encode($stats->map(fn ($item) => [
                    'target' => (float) ($item->target_value ?? 0),
                    'displayValue' => (string) ($item->display_value ?? ''),
                    'label' => (string) ($item->label ?? ''),
                ])->values()->all()),
                'type' => 'json',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        PageSection::where('page_id', $aboutPage->id)
            ->where('key', 'faq')
            ->update(['order' => 8]);
        PageSection::where('page_id', $aboutPage->id)
            ->where('key', 'blog_header')
            ->update(['order' => 9]);
    }

    public function down(): void
    {
        Schema::table('benefits_stats_items', function (Blueprint $table) {
            $table->dropColumn('display_value');
        });
    }

    private function formatDisplayValue(float $target, int $index): string
    {
        return match ($index) {
            0 => (int) round($target).'+',
            1 => (int) round($target).'GB',
            2 => $target >= 1000 ? '1K' : (string) (int) round($target),
            3 => (int) round($target).'%',
            4 => $target >= 1000 ? (int) round($target / 1000).'K+' : (int) round($target).'+',
            default => (string) $target,
        };
    }
};
