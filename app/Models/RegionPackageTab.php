<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RegionPackageTab extends Model
{
    protected $fillable = [
        'region_package_page_id',
        'tab_key',
        'label',
        'sort_order',
    ];

    public function page()
    {
        return $this->belongsTo(RegionPackagePage::class, 'region_package_page_id');
    }

    public function products()
    {
        return $this->hasMany(RegionPackageProduct::class)->orderBy('sort_order');
    }
}
