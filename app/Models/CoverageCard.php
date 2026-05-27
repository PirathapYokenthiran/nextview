<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CoverageCard extends Model
{
    protected $fillable = [
        'coverage_setting_id',
        'sort_order',
        'image_path',
        'title',
        'link_url',
    ];

    public function setting()
    {
        return $this->belongsTo(CoverageSetting::class, 'coverage_setting_id');
    }
}

