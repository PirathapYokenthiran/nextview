<?php

use App\Models\RegionPackagePage;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Region-specific Vbox tab product prices (15 month, 12 month, remote).
     *
     * @var array<string, list<string>>
     */
    private array $pricesByRegion = [
        'europe' => ['€139', '€119', '€15'],
        'united-kingdom' => ['£120', '£99', '£10'],
        'australia' => ['A$139', 'A$119', 'A$15'],
        'switzerland' => ['CHF 139', 'CHF 119', 'CHF 15'],
        'other-countries' => ['€139', '€119', '€15'],
    ];

    public function up(): void
    {
        if (! Schema::hasTable('region_package_pages')) {
            return;
        }

        foreach ($this->pricesByRegion as $slug => $prices) {
            $page = RegionPackagePage::query()
                ->where('region_slug', $slug)
                ->with(['tabs' => fn ($q) => $q->where('tab_key', 'vbox')->with('products')])
                ->first();

            if (! $page) {
                continue;
            }

            $vboxTab = $page->tabs->first();
            if (! $vboxTab) {
                continue;
            }

            $products = $vboxTab->products->sortBy('sort_order')->values();
            foreach ($products as $index => $product) {
                if (! isset($prices[$index])) {
                    continue;
                }

                DB::table('region_package_products')
                    ->where('id', $product->id)
                    ->update([
                        'price_display' => $prices[$index],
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
