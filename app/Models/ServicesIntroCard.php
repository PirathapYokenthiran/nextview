<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServicesIntroCard extends Model
{
    protected $fillable = [
        'services_intro_setting_id',
        'sort_order',
        'icon',
        'title',
        'description',
        'read_more_text',
        'read_more_url',
    ];

    public function setting()
    {
        return $this->belongsTo(ServicesIntroSetting::class, 'services_intro_setting_id');
    }
}

