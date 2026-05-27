<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EnjoySectionSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'subtitle',
        'image_path',
        'body_text',
        'promo_text',
        'price_box_label',
        'price_amount',
        'price_label',
        'prepaid_title',
        'prepaid_subtitle',
        'prepaid_link_text',
        'prepaid_link_url',
        'cta_text',
        'cta_url',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function images()
    {
        return $this->hasMany(EnjoySectionImage::class)->orderBy('sort_order');
    }
}

