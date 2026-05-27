<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RegionPackageProduct extends Model
{
    protected $fillable = [
        'region_package_tab_id',
        'sort_order',
        'title',
        'description',
        'image_path',
        'screen_label',
        'referral_banner',
        'feature_1',
        'feature_2',
        'usage_note',
        'price_display',
        'in_stock',
        'is_featured',
        'buy_url',
    ];

    protected $casts = [
        'in_stock' => 'boolean',
        'is_featured' => 'boolean',
    ];

    public function tab()
    {
        return $this->belongsTo(RegionPackageTab::class, 'region_package_tab_id');
    }
}
