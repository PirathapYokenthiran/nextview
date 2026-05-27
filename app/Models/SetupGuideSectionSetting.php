<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SetupGuideSectionSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'section_key',
        'title',
        'body_text',
        'image_path',
        'image_alt',
        'subtitle',
        'cta_text',
        'cta_url',
        'download_url',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function items()
    {
        return $this->hasMany(SetupGuideSectionItem::class)->orderBy('sort_order');
    }
}

