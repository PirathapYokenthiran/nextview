<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OurContentSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'body_text',
        'secondary_text',
        'image_path',
        'cta_text',
        'cta_url',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function listItems()
    {
        return $this->hasMany(OurContentListItem::class)->orderBy('sort_order');
    }
}

