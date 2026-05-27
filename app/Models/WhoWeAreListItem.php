<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WhoWeAreListItem extends Model
{
    protected $fillable = [
        'who_we_are_setting_id',
        'sort_order',
        'text',
    ];

    public function setting()
    {
        return $this->belongsTo(WhoWeAreSetting::class, 'who_we_are_setting_id');
    }
}

