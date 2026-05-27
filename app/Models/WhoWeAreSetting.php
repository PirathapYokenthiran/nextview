<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhoWeAreSetting extends Model
{
    protected $fillable = [
        'page_section_id',
        'label',
        'title',
        'body_text',
        'cta_text',
        'cta_url',
        'primary_image_path',
        'secondary_image_path',
        'tertiary_image_path',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function listItems()
    {
        return $this->hasMany(WhoWeAreListItem::class)->orderBy('sort_order');
    }
}

