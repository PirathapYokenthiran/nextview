<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FaqSectionSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'image_path',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function items()
    {
        return $this->hasMany(FaqSectionItem::class)->orderBy('sort_order');
    }
}

