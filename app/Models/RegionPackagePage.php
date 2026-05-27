<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RegionPackagePage extends Model
{
    public const DEFAULT_TABS = [
        ['key' => 'vbox', 'label' => 'V box'],
        ['key' => 'fire_stick', 'label' => 'Fire Stick'],
        ['key' => 'subscription', 'label' => 'Subscription'],
    ];

    protected $fillable = [
        'coverage_card_id',
        'region_slug',
        'label',
        'title',
        'currency_symbol',
    ];

    public function coverageCard()
    {
        return $this->belongsTo(CoverageCard::class);
    }

    public function tabs()
    {
        return $this->hasMany(RegionPackageTab::class)->orderBy('sort_order');
    }

    public function ensureTabs(): self
    {
        foreach (self::DEFAULT_TABS as $index => $definition) {
            RegionPackageTab::query()->firstOrCreate(
                [
                    'region_package_page_id' => $this->id,
                    'tab_key' => $definition['key'],
                ],
                [
                    'label' => $definition['label'],
                    'sort_order' => $index,
                ]
            );
        }

        return $this;
    }

    public function toContentArray(): array
    {
        $this->loadMissing(['tabs.products']);
        $tabsByKey = $this->tabs->keyBy('tab_key');

        $tabs = collect(self::DEFAULT_TABS)->map(function (array $definition, int $index) use ($tabsByKey) {
            $tab = $tabsByKey->get($definition['key']);

            if (! $tab) {
                return [
                    'key' => $definition['key'],
                    'label' => $definition['label'],
                    'products' => [],
                ];
            }

            return [
                'key' => (string) $tab->tab_key,
                'label' => (string) ($tab->label ?: $definition['label']),
                'products' => $tab->products->map(fn (RegionPackageProduct $product) => [
                    'title' => (string) $product->title,
                    'description' => (string) ($product->description ?? ''),
                    'image' => (string) ($product->image_path ?? ''),
                    'screenLabel' => (string) ($product->screen_label ?? ''),
                    'referralBanner' => (string) ($product->referral_banner ?? ''),
                    'feature1' => (string) ($product->feature_1 ?? ''),
                    'feature2' => (string) ($product->feature_2 ?? ''),
                    'usageNote' => (string) ($product->usage_note ?? ''),
                    'priceDisplay' => (string) ($product->price_display ?? ''),
                    'inStock' => (bool) $product->in_stock,
                    'isFeatured' => (bool) $product->is_featured,
                    'buyUrl' => (string) ($product->buy_url ?? '/contact'),
                ])->values()->toArray(),
            ];
        })->values()->toArray();

        return [
            'label' => (string) ($this->label ?? ''),
            'title' => (string) ($this->title ?? ''),
            'currencySymbol' => (string) ($this->currency_symbol ?? '€'),
            'tabs' => $tabs,
            'trial' => RegionPackageSharedTrialSetting::instance()->toContentArray(),
            'faq' => PackageDetailsFaqSetting::instance()->toContentArray(),
        ];
    }

    public static function contentForRegion(string $slug): array
    {
        $page = static::query()->where('region_slug', $slug)->first();

        if (! $page) {
            return [];
        }

        $page->ensureTabs();

        return $page->toContentArray();
    }
}
