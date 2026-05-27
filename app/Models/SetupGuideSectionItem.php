<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SetupGuideSectionItem extends Model
{
    protected $fillable = [
        'setup_guide_section_setting_id',
        'item_type',
        'sort_order',
        'title',
        'description',
        'image_path',
        'text',
    ];

    public function setting()
    {
        return $this->belongsTo(SetupGuideSectionSetting::class, 'setup_guide_section_setting_id');
    }
}

