<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ChannelListSidebarSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'brand_subtitle',
        'browse_label',
        'categories_label',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}
