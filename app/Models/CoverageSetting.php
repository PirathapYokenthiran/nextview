<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CoverageSetting extends Model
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
        return $this->hasMany(CoverageCard::class)->orderBy('sort_order');
    }
}

