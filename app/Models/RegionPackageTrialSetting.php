<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RegionPackageTrialSetting extends Model
{
    protected $fillable = [
        'region_package_page_id',
        'label',
        'title',
        'subtitle',
        'price_prefix',
        'price_suffix',
        'price_note',
        'primary_cta_text',
        'primary_cta_url',
        'secondary_cta_text',
        'secondary_cta_url',
        'background_image',
        'shape_image',
    ];

    public function page()
    {
        return $this->belongsTo(RegionPackagePage::class, 'region_package_page_id');
    }
}
