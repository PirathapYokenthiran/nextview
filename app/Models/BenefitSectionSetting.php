<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BenefitSectionSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'image_path',
        'badge_label',
        'badge_value',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function items()
    {
        return $this->hasMany(BenefitSectionItem::class)->orderBy('sort_order');
    }
}

