<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BenefitsStatsSetting extends Model
{
    protected $fillable = [
        'page_section_id',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function items()
    {
        return $this->hasMany(BenefitsStatsItem::class)->orderBy('sort_order');
    }
}

