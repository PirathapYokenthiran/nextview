<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PackageDetailsFaqSetting extends Model
{
    protected $table = 'package_details_faq_settings';

    protected $fillable = [
        'label',
        'title',
        'image_path',
    ];

    public static function instance(): self
    {
        return static::query()->firstOrCreate([], [
            'label' => 'FAQ',
            'title' => 'Find what you want to know',
            'image_path' => '/images/girl_1779532683.png',
        ]);
    }

    public function items()
    {
        return $this->hasMany(PackageDetailsFaqItem::class)->orderBy('sort_order');
    }

    public function toContentArray(): array
    {
        $this->loadMissing('items');

        return [
            'label' => (string) $this->label,
            'title' => (string) $this->title,
            'image' => (string) $this->image_path,
            'items' => $this->items->map(fn (PackageDetailsFaqItem $item) => [
                'q' => (string) $item->question,
                'a' => (string) $item->answer,
            ])->values()->toArray(),
        ];
    }
}
