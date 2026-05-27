<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChannelListSearchSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'placeholder',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}
