<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TrialCtaSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'subtitle',
        'price_prefix',
        'price_suffix',
        'price_note',
        'primary_button_text',
        'primary_button_url',
        'secondary_button_text',
        'secondary_button_url',
        'background_image_path',
        'shape_image_path',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }
}

