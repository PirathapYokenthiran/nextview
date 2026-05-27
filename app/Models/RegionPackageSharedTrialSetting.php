<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RegionPackageSharedTrialSetting extends Model
{
    public const DEFAULT_SHAPE_IMAGE = '/images/shape.png';

    protected $fillable = [
        'label',
        'title',
        'subtitle',
        'price_prefix',
        'price_suffix',
        'price_note',
        'primary_cta_text',
        'primary_cta_url',
        'secondary_cta_text',
        'secondary_cta_url',
        'background_image',
        'shape_image',
    ];

    public static function instance(): self
    {
        return static::query()->firstOrCreate([], [
            'label' => 'TRIAL',
            'title' => "Start now. Don't hesitate to test our service",
            'subtitle' => 'Test account. Get full access to all channels and VOD',
            'price_prefix' => 'free',
            'price_suffix' => '/ 1 Day',
            'price_note' => '1 Day Test Satisfied',
            'primary_cta_text' => 'Test Now Our Service',
            'primary_cta_url' => '/contact',
            'secondary_cta_text' => 'Call: +442037690498 For Any Enquiry',
            'secondary_cta_url' => 'tel:+442037690498',
            'background_image' => '/images/person_1779701690.png',
            'shape_image' => self::DEFAULT_SHAPE_IMAGE,
        ]);
    }

    public function toContentArray(): array
    {
        return [
            'label' => (string) ($this->label ?? ''),
            'title' => (string) ($this->title ?? ''),
            'subtitle' => (string) ($this->subtitle ?? ''),
            'pricePrefix' => (string) ($this->price_prefix ?? ''),
            'priceSuffix' => (string) ($this->price_suffix ?? ''),
            'priceNote' => (string) ($this->price_note ?? ''),
            'primaryCtaText' => (string) ($this->primary_cta_text ?? ''),
            'primaryCtaUrl' => (string) ($this->primary_cta_url ?? '/contact'),
            'secondaryCtaText' => (string) ($this->secondary_cta_text ?? ''),
            'secondaryCtaUrl' => (string) ($this->secondary_cta_url ?? ''),
            'backgroundImage' => (string) ($this->background_image ?? ''),
            'shapeImage' => self::DEFAULT_SHAPE_IMAGE,
        ];
    }
}
