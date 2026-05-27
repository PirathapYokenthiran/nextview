<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MissionVision extends Model
{
    protected $fillable = [
        'page_section_id',
        'mission_label',
        'mission_title',
        'mission_image',
        'vision_label',
        'vision_title',
        'vision_image',
        'button_text',
        'button_url',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function items()
    {
        return $this->hasMany(MissionVisionItem::class)->orderBy('sort_order');
    }
}

