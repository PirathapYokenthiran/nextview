<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Channel extends Model
{
    protected $fillable = ['page_section_id', 'sidebar_menu_id', 'name', 'image', 'is_popular', 'is_hd', 'is_news', 'sort_order'];
    protected $casts = [
        'is_popular' => 'boolean',
        'is_hd' => 'boolean',
        'is_news' => 'boolean',
    ];

    public function pageSection()
    {
        return $this->belongsTo(PageSection::class);
    }

    public function sidebarMenu()
    {
        return $this->belongsTo(SidebarMenu::class);
    }
}
