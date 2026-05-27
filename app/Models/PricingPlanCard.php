<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PricingPlanCard extends Model
{
    protected $fillable = [
        'pricing_plan_setting_id',
        'sort_order',
        'badge',
        'plan_title',
        'plan_subtitle',
        'top_image_path',
        'background_image_path',
        'features',
        'button_text',
        'button_url',
    ];

    protected $casts = [
        'features' => 'array',
    ];

    public function setting()
    {
        return $this->belongsTo(PricingPlanSetting::class, 'pricing_plan_setting_id');
    }
}

