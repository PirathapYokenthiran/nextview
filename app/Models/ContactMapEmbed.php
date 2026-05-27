<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactMapEmbed extends Model
{
    protected $fillable = [
        'page_section_id',
        'embed_src',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}
