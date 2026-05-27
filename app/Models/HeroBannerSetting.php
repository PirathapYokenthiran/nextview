<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HeroBannerSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'subtitle',
        'image_path',
        'cta_text',
        'cta_url',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}

