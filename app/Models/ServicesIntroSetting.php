<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServicesIntroSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function cards()
    {
        return $this->hasMany(ServicesIntroCard::class)->orderBy('sort_order');
    }
}

