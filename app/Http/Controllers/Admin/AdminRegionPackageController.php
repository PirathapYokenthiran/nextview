<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\RegionPackagePage;
use App\Models\RegionPackageProduct;
use App\Models\PackageDetailsFaqItem;
use App\Models\PackageDetailsFaqSetting;
use App\Models\RegionPackageSharedTrialSetting;
use App\Models\RegionPackageTab;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class AdminRegionPackageController extends Controller
{
    public function index(): Response
    {
        $regionPackages = RegionPackagePage::query()
            ->with('coverageCard')
            ->orderBy('id')
            ->get()
            ->map(fn (RegionPackagePage $page) => [
                'id' => $page->id,
                'regionSlug' => $page->region_slug,
                'title' => $page->title,
                'label' => $page->label,
                'currencySymbol' => $page->currency_symbol,
                'coverageTitle' => $page->coverageCard?->title,
                'publicUrl' => '/packages/'.$page->region_slug,
            ]);

        $cta = RegionPackageSharedTrialSetting::instance();
        $faq = PackageDetailsFaqSetting::instance()->load('items');

        return Inertia::render('Admin/RegionPackages/Index', [
            'regionPackages' => $regionPackages,
            'sharedCta' => $cta->toContentArray(),
            'sharedFaq' => $faq->toContentArray(),
        ]);
    }

    public function edit(string $region): Response
    {
        $page = RegionPackagePage::query()
            ->where('region_slug', $region)
            ->with(['tabs.products', 'coverageCard'])
            ->firstOrFail();

        $page->ensureTabs();
        $page->load(['tabs.products']);

        return Inertia::render('Admin/RegionPackages/Edit', [
            'regionPackage' => array_merge([
                'id' => $page->id,
                'regionSlug' => $page->region_slug,
                'coverageTitle' => $page->coverageCard?->title,
            ], $page->toContentArray()),
        ]);
    }

    public function update(Request $request, string $region): RedirectResponse
    {
        $page = RegionPackagePage::query()
            ->where('region_slug', $region)
            ->firstOrFail();

        $validated = $request->validate([
            'label' => ['nullable', 'string', 'max:255'],
            'title' => ['nullable', 'string', 'max:255'],
            'currencySymbol' => ['nullable', 'string', 'max:10'],
            'tabs' => ['required', 'array'],
            'tabs.*.key' => ['required', 'string', 'max:40'],
            'tabs.*.label' => ['nullable', 'string', 'max:255'],
            'tabs.*.products' => ['nullable', 'array'],
            'tabs.*.products.*.title' => ['required', 'string', 'max:255'],
            'tabs.*.products.*.description' => ['required', 'string'],
            'tabs.*.products.*.image' => ['required', 'string', 'max:500'],
            'tabs.*.products.*.screenLabel' => ['nullable', 'string', 'max:255'],
            'tabs.*.products.*.referralBanner' => ['required', 'string', 'max:255'],
            'tabs.*.products.*.feature1' => ['required', 'string', 'max:255'],
            'tabs.*.products.*.feature2' => ['required', 'string', 'max:255'],
            'tabs.*.products.*.usageNote' => ['nullable', 'string', 'max:255'],
            'tabs.*.products.*.priceDisplay' => ['required', 'string', 'max:50'],
            'tabs.*.products.*.inStock' => ['nullable', 'boolean'],
            'tabs.*.products.*.isFeatured' => ['nullable', 'boolean'],
            'tabs.*.products.*.buyUrl' => ['required', 'string', 'max:500'],
        ]);

        DB::transaction(function () use ($page, $validated) {
            $page->update([
                'label' => trim((string) ($validated['label'] ?? '')) ?: null,
                'title' => trim((string) ($validated['title'] ?? '')) ?: null,
                'currency_symbol' => trim((string) ($validated['currencySymbol'] ?? '')) ?: $page->currency_symbol,
            ]);

            $page->ensureTabs();
            $this->persistTabsAndProducts($page, $validated['tabs']);
        });

        return redirect()
            ->route('admin.region-packages.edit', $region)
            ->with('success', 'Region package page updated successfully.');
    }

    public function editCta(): Response
    {
        return Inertia::render('Admin/RegionPackages/EditCta', [
            'cta' => RegionPackageSharedTrialSetting::instance()->toContentArray(),
        ]);
    }

    public function updateCta(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'label' => ['nullable', 'string', 'max:255'],
            'title' => ['nullable', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string'],
            'pricePrefix' => ['nullable', 'string', 'max:50'],
            'priceSuffix' => ['nullable', 'string', 'max:50'],
            'priceNote' => ['nullable', 'string', 'max:255'],
            'primaryCtaText' => ['nullable', 'string', 'max:255'],
            'primaryCtaUrl' => ['nullable', 'string', 'max:500'],
            'secondaryCtaText' => ['nullable', 'string', 'max:255'],
            'secondaryCtaUrl' => ['nullable', 'string', 'max:500'],
            'backgroundImage' => ['nullable', 'string', 'max:500'],
        ]);

        $setting = RegionPackageSharedTrialSetting::instance();
        $setting->update([
            'label' => trim((string) ($validated['label'] ?? '')) ?: null,
            'title' => trim((string) ($validated['title'] ?? '')) ?: null,
            'subtitle' => trim((string) ($validated['subtitle'] ?? '')) ?: null,
            'price_prefix' => trim((string) ($validated['pricePrefix'] ?? '')) ?: null,
            'price_suffix' => trim((string) ($validated['priceSuffix'] ?? '')) ?: null,
            'price_note' => trim((string) ($validated['priceNote'] ?? '')) ?: null,
            'primary_cta_text' => trim((string) ($validated['primaryCtaText'] ?? '')) ?: null,
            'primary_cta_url' => trim((string) ($validated['primaryCtaUrl'] ?? '')) ?: null,
            'secondary_cta_text' => trim((string) ($validated['secondaryCtaText'] ?? '')) ?: null,
            'secondary_cta_url' => trim((string) ($validated['secondaryCtaUrl'] ?? '')) ?: null,
            'background_image' => trim((string) ($validated['backgroundImage'] ?? '')) ?: null,
            'shape_image' => RegionPackageSharedTrialSetting::DEFAULT_SHAPE_IMAGE,
        ]);

        return redirect()
            ->route('admin.region-packages.cta.edit')
            ->with('success', 'CTA section updated successfully.');
    }

    public function editFaq(): Response
    {
        return Inertia::render('Admin/RegionPackages/EditFaq', [
            'faq' => PackageDetailsFaqSetting::instance()->load('items')->toContentArray(),
        ]);
    }

    public function updateFaq(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'label' => ['required', 'string', 'max:255'],
            'title' => ['required', 'string', 'max:255'],
            'image' => ['required', 'string', 'max:500'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.q' => ['required', 'string'],
            'items.*.a' => ['required', 'string'],
        ]);

        DB::transaction(function () use ($validated) {
            $setting = PackageDetailsFaqSetting::instance();
            $setting->update([
                'label' => trim((string) $validated['label']),
                'title' => trim((string) $validated['title']),
                'image_path' => trim((string) $validated['image']),
            ]);

            PackageDetailsFaqItem::query()
                ->where('package_details_faq_setting_id', $setting->id)
                ->delete();

            foreach ($validated['items'] as $index => $item) {
                if (! is_array($item)) {
                    continue;
                }

                PackageDetailsFaqItem::create([
                    'package_details_faq_setting_id' => $setting->id,
                    'sort_order' => (int) $index,
                    'question' => trim((string) ($item['q'] ?? '')),
                    'answer' => trim((string) ($item['a'] ?? '')),
                ]);
            }
        });

        return redirect()
            ->route('admin.region-packages.faq.edit')
            ->with('success', 'FAQ section updated successfully.');
    }

    /**
     * @param  array<int, array<string, mixed>>  $tabs
     */
    private function persistTabsAndProducts(RegionPackagePage $page, array $tabs): void
    {
        foreach ($tabs as $tabIndex => $tabData) {
            if (! is_array($tabData)) {
                continue;
            }

            $tabKey = trim((string) ($tabData['key'] ?? ''));
            if ($tabKey === '') {
                continue;
            }

            $tab = RegionPackageTab::query()->updateOrCreate(
                [
                    'region_package_page_id' => $page->id,
                    'tab_key' => $tabKey,
                ],
                [
                    'label' => trim((string) ($tabData['label'] ?? '')) ?: $this->defaultTabLabel($tabKey),
                    'sort_order' => (int) $tabIndex,
                ]
            );

            RegionPackageProduct::query()
                ->where('region_package_tab_id', $tab->id)
                ->delete();

            $products = is_array($tabData['products'] ?? null) ? $tabData['products'] : [];
            $featuredSet = false;
            foreach ($products as $productIndex => $product) {
                if (! is_array($product)) {
                    continue;
                }

                $title = trim((string) ($product['title'] ?? ''));
                if ($title === '') {
                    continue;
                }

                $isFeatured = (bool) ($product['isFeatured'] ?? false);
                if ($isFeatured && $featuredSet) {
                    $isFeatured = false;
                }
                if ($isFeatured) {
                    $featuredSet = true;
                }

                RegionPackageProduct::create([
                    'region_package_tab_id' => $tab->id,
                    'sort_order' => (int) $productIndex,
                    'title' => $title,
                    'description' => trim((string) ($product['description'] ?? '')) ?: null,
                    'image_path' => trim((string) ($product['image'] ?? '')) ?: null,
                    'screen_label' => trim((string) ($product['screenLabel'] ?? '')) ?: null,
                    'referral_banner' => trim((string) ($product['referralBanner'] ?? '')) ?: null,
                    'feature_1' => trim((string) ($product['feature1'] ?? '')) ?: null,
                    'feature_2' => trim((string) ($product['feature2'] ?? '')) ?: null,
                    'usage_note' => trim((string) ($product['usageNote'] ?? '')) ?: null,
                    'price_display' => trim((string) ($product['priceDisplay'] ?? '')) ?: null,
                    'in_stock' => (bool) ($product['inStock'] ?? false),
                    'is_featured' => $isFeatured,
                    'buy_url' => trim((string) ($product['buyUrl'] ?? '/contact')) ?: '/contact',
                ]);
            }
        }
    }

    private function defaultTabLabel(string $tabKey): string
    {
        foreach (RegionPackagePage::DEFAULT_TABS as $definition) {
            if ($definition['key'] === $tabKey) {
                return $definition['label'];
            }
        }

        return ucwords(str_replace('_', ' ', $tabKey));
    }
}
