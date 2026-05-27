<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PoweringDailyLifeItem extends Model
{
    protected $fillable = [
        'powering_daily_life_setting_id',
        'item_type',
        'sort_order',
        'text',
    ];

    public function setting()
    {
        return $this->belongsTo(PoweringDailyLifeSetting::class, 'powering_daily_life_setting_id');
    }
}

