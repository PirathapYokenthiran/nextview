<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HomeHeroSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'subtitle',
        'search_placeholder',
        'cta_text',
        'cta_url',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function checklistItems()
    {
        return $this->hasMany(HomeHeroChecklistItem::class)->orderBy('sort_order');
    }
}

