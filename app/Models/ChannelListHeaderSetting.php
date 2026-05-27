<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChannelListHeaderSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'main_title',
        'subtitle',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}
