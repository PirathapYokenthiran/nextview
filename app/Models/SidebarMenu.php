<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SidebarMenu extends Model
{
    protected $fillable = ['page_section_id', 'menu_id', 'label', 'sort_order'];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function channels()
    {
        return $this->hasMany(Channel::class)->orderBy('sort_order');
    }
}
