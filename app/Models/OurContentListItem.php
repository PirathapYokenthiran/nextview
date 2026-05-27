<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OurContentListItem extends Model
{
    protected $fillable = [
        'our_content_setting_id',
        'sort_order',
        'text',
    ];

    public function setting()
    {
        return $this->belongsTo(OurContentSetting::class, 'our_content_setting_id');
    }
}

