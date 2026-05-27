<?php

require __DIR__.'/vendor/autoload.php';
$app = require __DIR__.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();

use App\Models\RegionPackagePage;
use App\Models\PackageDetailsFaqSetting;
use App\Models\RegionPackageSharedTrialSetting;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

echo "=== TABLES ===\n";
foreach ([
    'region_package_pages',
    'region_package_tabs',
    'region_package_products',
    'region_package_shared_trial_settings',
    'package_details_faq_settings',
    'package_details_faq_items',
] as $table) {
    echo $table.': '.(Schema::hasTable($table) ? DB::table($table)->count().' rows' : 'MISSING')."\n";
}

echo "\n=== PER COUNTRY ===\n";
$pages = RegionPackagePage::query()->with(['tabs.products'])->orderBy('region_slug')->get();
foreach ($pages as $page) {
    echo "\n--- {$page->region_slug} (id {$page->id}) ---\n";
    echo "  Page: title=\"{$page->title}\", currency=\"{$page->currency_symbol}\"\n";
    foreach ($page->tabs as $tab) {
        echo "  Tab [{$tab->tab_key}] \"{$tab->label}\": {$tab->products->count()} products\n";
        foreach ($tab->products as $p) {
            echo "    - {$p->title} | {$p->price_display} | img=".($p->image_path ? 'yes' : 'no')." | featured=".($p->is_featured ? 'Y' : 'N')." | stock=".($p->in_stock ? 'Y' : 'N')."\n";
        }
    }
}

echo "\n=== SHARED CTA ===\n";
$trial = RegionPackageSharedTrialSetting::instance();
echo "  title: {$trial->title}\n";

echo "\n=== SHARED FAQ ===\n";
$faq = PackageDetailsFaqSetting::instance()->load('items');
echo "  title: {$faq->title}\n";
echo "  items: ".$faq->items->count()."\n";

echo "\n=== PRODUCT TABLE COLUMNS ===\n";
$cols = Schema::getColumnListing('region_package_products');
echo implode(', ', $cols)."\n";
