<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BlogHeaderSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'link_text',
        'link_url',
        'image_path',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}
