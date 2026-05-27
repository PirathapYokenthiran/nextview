<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BenefitSectionItem extends Model
{
    protected $fillable = [
        'benefit_section_setting_id',
        'sort_order',
        'icon',
        'title',
        'description',
    ];

    public function setting()
    {
        return $this->belongsTo(BenefitSectionSetting::class, 'benefit_section_setting_id');
    }
}

