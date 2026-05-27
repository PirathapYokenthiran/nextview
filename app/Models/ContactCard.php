<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactCard extends Model
{
    protected $fillable = [
        'page_section_id',
        'card_type',
        'title',
        'sort_order',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function lines()
    {
        return $this->hasMany(ContactCardLine::class)->orderBy('sort_order');
    }
}
