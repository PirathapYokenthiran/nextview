<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EnjoySectionImage extends Model
{
    protected $fillable = [
        'enjoy_section_setting_id',
        'sort_order',
        'image_path',
    ];

    public function setting()
    {
        return $this->belongsTo(EnjoySectionSetting::class, 'enjoy_section_setting_id');
    }
}

