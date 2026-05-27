<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Popup extends Model
{
    const TYPE_ANNOUNCEMENT = 'announcement';
    const TYPE_OFFER = 'offer';
    const TYPE_NEWS = 'news';
    const TYPE_NOTICE = 'notice';

    protected $fillable = [
        'popup_type',
        'title',
        'message',
        'image',
        'button_text',
        'button_link',
        'position',
        'show_on_pages',
        'start_date',
        'end_date',
        'status',
    ];

    protected $casts = [
        'start_date' => 'date',
        'end_date' => 'date',
        'status' => 'boolean',
    ];

    public static function typeLabels(): array
    {
        return [
            self::TYPE_ANNOUNCEMENT => 'Announcement',
            self::TYPE_OFFER => 'Offer',
            self::TYPE_NEWS => 'News',
            self::TYPE_NOTICE => 'Notice',
        ];
    }

    public function getTypeLabelAttribute(): string
    {
        return self::typeLabels()[$this->popup_type] ?? $this->popup_type;
    }

    public function scopeActive($query)
    {
        return $query->where('status', true)
            ->where(function ($q) {
                $q->whereNull('start_date')->orWhere('start_date', '<=', now()->toDateString());
            })
            ->where(function ($q) {
                $q->whereNull('end_date')->orWhere('end_date', '>=', now()->toDateString());
            });
    }

    public static function getActiveForSite(): array
    {
        return static::active()
            ->orderBy('position')
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn ($p) => [
                'id' => $p->id,
                'popup_type' => $p->popup_type,
                'type_label' => $p->type_label,
                'title' => $p->title,
                'message' => $p->message,
                'button_link' => $p->button_link,
                'button_text' => $p->button_text,
                'image' => $p->image,
                'show_on_pages' => $p->show_on_pages,
            ])
            ->toArray();
    }
}
