<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MissionVisionItem extends Model
{
    protected $fillable = [
        'mission_vision_id',
        'item_type',
        'sort_order',
        'text',
        'title',
        'description',
    ];

    public function missionVision()
    {
        return $this->belongsTo(MissionVision::class);
    }
}
