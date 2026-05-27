<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BrandCarouselLogo extends Model
{
    protected $fillable = [
        'page_section_id',
        'sort_order',
        'image_path',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}
