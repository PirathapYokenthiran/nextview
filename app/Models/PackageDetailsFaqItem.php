<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PackageDetailsFaqItem extends Model
{
    protected $table = 'package_details_faq_items';

    protected $fillable = [
        'package_details_faq_setting_id',
        'sort_order',
        'question',
        'answer',
    ];

    public function setting()
    {
        return $this->belongsTo(PackageDetailsFaqSetting::class, 'package_details_faq_setting_id');
    }
}
