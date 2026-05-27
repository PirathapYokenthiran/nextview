<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PricingPlanSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function cards()
    {
        return $this->hasMany(PricingPlanCard::class)->orderBy('sort_order');
    }
}

