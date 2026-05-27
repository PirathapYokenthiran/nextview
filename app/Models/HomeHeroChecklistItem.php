<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HomeHeroChecklistItem extends Model
{
    protected $fillable = [
        'home_hero_setting_id',
        'sort_order',
        'text',
    ];

    public function setting()
    {
        return $this->belongsTo(HomeHeroSetting::class, 'home_hero_setting_id');
    }
}

