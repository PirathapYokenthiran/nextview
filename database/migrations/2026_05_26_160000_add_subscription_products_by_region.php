<?php

use App\Models\RegionPackagePage;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const SUBSCRIPTION_IMAGE = '/images/device_1779529660.png';

    /**
     * @var array<string, list<string>>
     */
    private array $subscriptionPricesByRegion = [
        'europe' => ['€2200', '€109', '€89'],
        'united-kingdom' => ['£2000', '£99', '£79'],
        'australia' => ['A$2200', 'A$109', 'A$89'],
        'switzerland' => ['CHF 2200', 'CHF 109', 'CHF 89'],
        'other-countries' => ['€2200', '€109', '€89'],
    ];

    /**
     * @return list<array<string, mixed>>
     */
    private function subscriptionProductTemplates(): array
    {
        return [
            [
                'title' => 'Life Time',
                'image_path' => '/images/life-time.png',
                'screen_label' => null,
                'sort_order' => 0,
                'is_featured' => false,
            ],
            [
                'title' => '15 Month',
                'image_path' => '/images/15-month.png',
                'screen_label' => null,
                'sort_order' => 1,
                'is_featured' => true,
            ],
            [
                'title' => '12 Month',
                'image_path' => '/images/12-month.png',
                'screen_label' => null,
                'sort_order' => 2,
                'is_featured' => false,
            ],
        ];
    }

    public function up(): void
    {
        if (! Schema::hasTable('region_package_products')) {
            return;
        }

        if (! Schema::hasColumn('region_package_products', 'screen_label')) {
            Schema::table('region_package_products', function (Blueprint $table) {
                $table->string('screen_label')->nullable()->after('image_path');
            });
        }

        foreach ($this->subscriptionPricesByRegion as $slug => $prices) {
            $page = RegionPackagePage::query()
                ->where('region_slug', $slug)
                ->with(['tabs' => fn ($q) => $q->where('tab_key', 'subscription')])
                ->first();

            if (! $page) {
                continue;
            }

            $subscriptionTab = $page->tabs->first();
            if (! $subscriptionTab) {
                continue;
            }

            DB::table('region_package_products')
                ->where('region_package_tab_id', $subscriptionTab->id)
                ->delete();

            foreach ($this->subscriptionProductTemplates() as $index => $template) {
                if (! isset($prices[$index])) {
                    continue;
                }

                DB::table('region_package_products')->insert([
                    'region_package_tab_id' => $subscriptionTab->id,
                    'sort_order' => $template['sort_order'],
                    'title' => $template['title'],
                    'description' => 'Fast Activation. Anti Freeze Stable Technology. 99.99% Up-time Servers',
                    'image_path' => $template['image_path'] ?? self::SUBSCRIPTION_IMAGE,
                    'screen_label' => $template['screen_label'],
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
        if (Schema::hasColumn('region_package_products', 'screen_label')) {
            Schema::table('region_package_products', function (Blueprint $table) {
                $table->dropColumn('screen_label');
            });
        }
    }
};
