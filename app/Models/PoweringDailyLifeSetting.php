<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PoweringDailyLifeSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'image_path',
        'price_label',
        'price_sub_label',
        'price_amount',
        'heading',
        'body_text',
        'cta_text',
        'cta_url',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function items()
    {
        return $this->hasMany(PoweringDailyLifeItem::class)->orderBy('sort_order');
    }
}

