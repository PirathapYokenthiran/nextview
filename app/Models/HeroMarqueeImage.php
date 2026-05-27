<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HeroMarqueeImage extends Model
{
    protected $fillable = [
        'page_section_id',
        'row_key',
        'slot_index',
        'image_path',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}
