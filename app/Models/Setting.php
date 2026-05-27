<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = ['key', 'value', 'group'];

    public static function getByKey(string $key, $default = null)
    {
        $s = static::where('key', $key)->first();
        return $s ? $s->value : $default;
    }

    public static function set(string $key, $value, ?string $group = 'general'): void
    {
        static::updateOrCreate(
            ['key' => $key],
            ['value' => $value, 'group' => $group]
        );
    }

    public static function getAllGrouped(): array
    {
        return static::all()->groupBy('group')->map(fn ($items) => $items->pluck('value', 'key'))->toArray();
    }

    public static function generalForSite(): array
    {
        $settings = static::where('group', 'general')->pluck('value', 'key')->toArray();

        $siteName = trim((string) ($settings['site_name'] ?? ''));
        $settings['site_name'] = $siteName !== '' ? $siteName : (string) config('app.name', 'Vbox TV');

        return $settings;
    }

    public static function faviconUrl(): string
    {
        $logo = trim((string) static::getByKey('site_logo', ''));
        if ($logo !== '') {
            return str_starts_with($logo, 'http') ? $logo : asset(ltrim($logo, '/'));
        }

        return asset('images/favicon.png');
    }
}
