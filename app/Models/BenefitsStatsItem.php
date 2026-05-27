<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BenefitsStatsItem extends Model
{
    protected $fillable = [
        'benefits_stats_setting_id',
        'sort_order',
        'target_value',
        'display_value',
        'label',
    ];

    public function setting()
    {
        return $this->belongsTo(BenefitsStatsSetting::class, 'benefits_stats_setting_id');
    }
}

