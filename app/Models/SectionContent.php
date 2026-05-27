<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SectionContent extends Model
{
    protected $fillable = [
        'section_id',
        'name',
        'value',
        'type',
    ];

    public function section()
    {
        return $this->belongsTo(Section::class);
    }
}

