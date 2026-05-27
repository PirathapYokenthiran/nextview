<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactBlockSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'body_text',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}
