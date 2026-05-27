<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FaqSectionItem extends Model
{
    protected $fillable = [
        'faq_section_setting_id',
        'sort_order',
        'question',
        'answer',
    ];

    public function setting()
    {
        return $this->belongsTo(FaqSectionSetting::class, 'faq_section_setting_id');
    }
}

