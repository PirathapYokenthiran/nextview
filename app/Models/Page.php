<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    public const MAIN_SLUGS = [
        'welcome',
        'about-us',
        'buy-now',
        'setup-guide',
        'channel-list',
        'contact',
        'services',
    ];

    protected $fillable = ['title', 'slug', 'meta'];
    protected $casts = ['meta' => 'array'];

    public function sections()
    {
        return $this->hasMany(PageSection::class)->orderBy('order');
    }

    public function genericSections()
    {
        return $this->hasMany(Section::class)->orderBy('order');
    }

    public function getSectionsKeyed(): array
    {
        $legacy = $this->relationLoaded('sections')
            ? $this->sections
                ->keyBy('key')
                ->map(function ($s) {
                    $content = (array) ($s->content ?? []);
                    if ($s->key === 'hero_marquee_images' && method_exists($s, 'getHeroMarqueeRows')) {
                        $content = array_merge($content, $s->getHeroMarqueeRows());
                    }

                    return $content;
                })
                ->toArray()
            : [];

        if ($this->relationLoaded('genericSections') && $this->genericSections->isNotEmpty()) {
            $generic = $this->genericSections
                ->keyBy('key')
                ->map(function ($s) use ($legacy) {
                    $content = $s->toContentArray();

                    // Keep hero marquee rows from normalized image table/legacy fallback when not present in section_contents.
                    if ($s->key === 'hero_marquee_images' && (! isset($content['row1']) || ! isset($content['row2']) || ! isset($content['row3']))) {
                        $legacyHero = (array) ($legacy['hero_marquee_images'] ?? []);
                        $content = array_merge($legacyHero, $content);
                    }

                    return $content;
                })
                ->toArray();

            // Normalized sections are the source of truth; legacy JSON is fallback only.
            return array_merge($legacy, $generic);
        }

        return $legacy;
    }
}
