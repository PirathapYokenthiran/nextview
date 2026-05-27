<?php

use App\Models\RegionPackagePage;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const FIRE_STICK_IMAGE = '/images/1562575696-removebg-preview_1773383337.png';

    /**
     * @var array<string, list<string>>
     */
    private array $fireStickPricesByRegion = [
        'europe' => ['€149', '€129', '€129', '€109', '€25', '€40'],
        'united-kingdom' => ['£129', '£109', '£109', '£89', '£00', '£35'],
        'australia' => ['A$149', 'A$129', 'A$129', 'A$109', 'A$25', 'A$45'],
        'switzerland' => ['CHF 149', 'CHF 129', 'CHF 129', 'CHF 109', 'CHF 25', 'CHF 45'],
        'other-countries' => ['€149', '€129', '€129', '€109', '€25', '€40'],
    ];

    /**
     * @return list<array<string, mixed>>
     */
    private function fireStickProductTemplates(): array
    {
        return [
            [
                'title' => 'FireStick 4K + 15 Months',
                'sort_order' => 0,
                'is_featured' => false,
            ],
            [
                'title' => 'FireStick 4K + 12 Months',
                'sort_order' => 1,
                'is_featured' => true,
            ],
            [
                'title' => 'FireStick Lite + 15 Months',
                'sort_order' => 2,
                'is_featured' => false,
            ],
            [
                'title' => 'FireStick Lite + 12 Months',
                'sort_order' => 3,
                'is_featured' => false,
            ],
            [
                'title' => 'FireStick 4K Only',
                'sort_order' => 4,
                'is_featured' => false,
            ],
            [
                'title' => 'FireStick Lite Only',
                'sort_order' => 5,
                'is_featured' => false,
            ],
        ];
    }

    public function up(): void
    {
        if (! Schema::hasTable('region_package_products')) {
            return;
        }

        if (! Schema::hasColumn('region_package_products', 'usage_note')) {
            Schema::table('region_package_products', function (Blueprint $table) {
                $table->string('usage_note')->nullable()->after('feature_2');
            });
        }

        foreach ($this->fireStickPricesByRegion as $slug => $prices) {
            $page = RegionPackagePage::query()
                ->where('region_slug', $slug)
                ->with(['tabs' => fn ($q) => $q->where('tab_key', 'fire_stick')])
                ->first();

            if (! $page) {
                continue;
            }

            $fireStickTab = $page->tabs->first();
            if (! $fireStickTab) {
                continue;
            }

            DB::table('region_package_products')
                ->where('region_package_tab_id', $fireStickTab->id)
                ->delete();

            foreach ($this->fireStickProductTemplates() as $index => $template) {
                if (! isset($prices[$index])) {
                    continue;
                }

                DB::table('region_package_products')->insert([
                    'region_package_tab_id' => $fireStickTab->id,
                    'sort_order' => $template['sort_order'],
                    'title' => $template['title'],
                    'description' => 'Fast Activation. Anti Freeze Stable Technology. 99.99% Up-time Servers',
                    'image_path' => self::FIRE_STICK_IMAGE,
                    'referral_banner' => 'Referral 2 Months Free',
                    'feature_1' => 'FHD & SD Channels',
                    'feature_2' => '4K/HD Quality Movies',
                    'usage_note' => 'ONLY ONE HOME USAGE',
                    'price_display' => $prices[$index],
                    'in_stock' => false,
                    'is_featured' => $template['is_featured'],
                    'buy_url' => '/contact',
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('region_package_products', 'usage_note')) {
            Schema::table('region_package_products', function (Blueprint $table) {
                $table->dropColumn('usage_note');
            });
        }
    }
};
