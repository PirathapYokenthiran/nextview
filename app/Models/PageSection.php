<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageSection extends Model
{
    protected $fillable = ['page_id', 'key', 'content', 'order'];
    protected $casts = ['content' => 'array'];

    public function page()
    {
        return $this->belongsTo(Page::class);
    }

    public function sidebarMenus()
    {
        return $this->hasMany(SidebarMenu::class)->orderBy('sort_order');
    }

    public function channels()
    {
        return $this->hasMany(Channel::class)->orderBy('sort_order');
    }

    public function missionVision()
    {
        return $this->hasOne(MissionVision::class);
    }

    public function brandCarouselLogos()
    {
        return $this->hasMany(BrandCarouselLogo::class)->orderBy('sort_order');
    }

    public function contactCards()
    {
        return $this->hasMany(ContactCard::class)->orderBy('sort_order');
    }

    public function contactMapEmbed()
    {
        return $this->hasOne(ContactMapEmbed::class);
    }

    public function contactBlockSetting()
    {
        return $this->hasOne(ContactBlockSetting::class);
    }

    public function channelListSearchSetting()
    {
        return $this->hasOne(ChannelListSearchSetting::class);
    }

    public function channelListHeaderSetting()
    {
        return $this->hasOne(ChannelListHeaderSetting::class);
    }

    public function channelListSidebarSetting()
    {
        return $this->hasOne(ChannelListSidebarSetting::class);
    }

    public function heroMarqueeImages()
    {
        return $this->hasMany(HeroMarqueeImage::class)
            ->orderByRaw("FIELD(row_key, 'row1', 'row2', 'row3')")
            ->orderBy('slot_index');
    }

    public function setupGuideSectionSetting()
    {
        return $this->hasOne(SetupGuideSectionSetting::class);
    }

    public function servicesIntroSetting()
    {
        return $this->hasOne(ServicesIntroSetting::class);
    }

    public function faqSectionSetting()
    {
        return $this->hasOne(FaqSectionSetting::class);
    }

    public function blogHeaderSetting()
    {
        return $this->hasOne(BlogHeaderSetting::class);
    }

    public function coverageSetting()
    {
        return $this->hasOne(CoverageSetting::class);
    }

    public function pricingPlanSetting()
    {
        return $this->hasOne(PricingPlanSetting::class);
    }

    public function ourContentSetting()
    {
        return $this->hasOne(OurContentSetting::class);
    }

    public function poweringDailyLifeSetting()
    {
        return $this->hasOne(PoweringDailyLifeSetting::class);
    }

    public function enjoySectionSetting()
    {
        return $this->hasOne(EnjoySectionSetting::class);
    }

    public function trialCtaSetting()
    {
        return $this->hasOne(TrialCtaSetting::class);
    }

    public function benefitSectionSetting()
    {
        return $this->hasOne(BenefitSectionSetting::class);
    }

    public function benefitsStatsSetting()
    {
        return $this->hasOne(BenefitsStatsSetting::class);
    }

    public function homeHeroSetting()
    {
        return $this->hasOne(HomeHeroSetting::class);
    }

    public function heroBannerSetting()
    {
        return $this->hasOne(HeroBannerSetting::class);
    }

    public function homeDeviceLogos()
    {
        return $this->hasMany(HomeDeviceLogo::class)->orderBy('sort_order');
    }

    public function whoWeAreSetting()
    {
        return $this->hasOne(WhoWeAreSetting::class);
    }

    public function getSetupGuideSectionContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('setupGuideSectionSetting')
            ? $this->setupGuideSectionSetting
            : $this->setupGuideSectionSetting()->with('items')->first();

        if (! $setting) {
            return $content;
        }

        $items = $setting->relationLoaded('items')
            ? $setting->items
            : $setting->items()->orderBy('sort_order')->get();

        if ($this->key === 'hero') {
            $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ''));
            $content['paragraph1'] = (string) ($setting->body_text ?? ($content['paragraph1'] ?? ''));
            $content['deviceImage'] = (string) ($setting->image_path ?? ($content['deviceImage'] ?? ''));
            $content['deviceImageAlt'] = (string) ($setting->image_alt ?? ($content['imageAlt'] ?? ($content['deviceImageAlt'] ?? '')));
        } elseif ($this->key === 'intro') {
            $content['heading'] = (string) ($setting->title ?? ($content['heading'] ?? ''));
            $content['paragraph1'] = (string) ($setting->body_text ?? ($content['paragraph1'] ?? ''));
            $content['paragraph2'] = (string) ($setting->subtitle ?? ($content['paragraph2'] ?? ''));
            $content['deviceImage'] = (string) ($setting->image_path ?? ($content['deviceImage'] ?? ''));
            $content['deviceImageAlt'] = (string) ($setting->image_alt ?? ($content['deviceImageAlt'] ?? ''));
        } elseif ($this->key === 'steps') {
            $normalized = $items
                ->where('item_type', 'step_card')
                ->sortBy('sort_order')
                ->values()
                ->map(fn ($item) => [
                    'image' => (string) ($item->image_path ?? ''),
                    'title' => (string) ($item->title ?? ''),
                    'description' => (string) ($item->description ?? ''),
                ])
                ->toArray();

            if ($normalized !== []) {
                $content['items'] = $normalized;
            }
        } elseif ($this->key === 'android_section') {
            $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ''));
            $content['downloadUrl'] = (string) ($setting->download_url ?? ($content['downloadUrl'] ?? ''));
            $normalized = $items
                ->where('item_type', 'android_step')
                ->sortBy('sort_order')
                ->values()
                ->map(fn ($item) => (string) ($item->text ?? ''))
                ->filter(fn ($text) => trim($text) !== '')
                ->values()
                ->toArray();
            if ($normalized !== []) {
                $content['steps'] = $normalized;
            }
        } elseif ($this->key === 'cta_banner') {
            $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ''));
            $content['subtitle'] = (string) ($setting->subtitle ?? ($content['subtitle'] ?? ''));
            $content['ctaText'] = (string) ($setting->cta_text ?? ($content['ctaText'] ?? ''));
            $content['ctaUrl'] = (string) ($setting->cta_url ?? ($content['ctaUrl'] ?? ''));
            $content['backgroundImage'] = (string) ($setting->image_path ?? ($content['backgroundImage'] ?? ''));
        }

        return $content;
    }

    public function getServicesIntroContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('servicesIntroSetting')
            ? $this->servicesIntroSetting
            : $this->servicesIntroSetting()->with('cards')->first();

        if (! $setting) {
            return $content;
        }

        $cards = $setting->relationLoaded('cards')
            ? $setting->cards
            : $setting->cards()->orderBy('sort_order')->get();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ''));
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ''));
        $content['cards'] = $cards->map(fn ($card) => [
            'icon' => (string) ($card->icon ?? 'live_tv'),
            'title' => (string) ($card->title ?? ''),
            'description' => (string) ($card->description ?? ''),
            'readMoreText' => (string) ($card->read_more_text ?? 'Read More'),
            'link' => (string) ($card->read_more_url ?? '/about-us'),
        ])->toArray();

        return $content;
    }

    public function getFaqContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('faqSectionSetting')
            ? $this->faqSectionSetting
            : $this->faqSectionSetting()->with('items')->first();

        if (! $setting) {
            return $content;
        }

        $items = $setting->relationLoaded('items')
            ? $setting->items
            : $setting->items()->orderBy('sort_order')->get();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ''));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ''));
        $content['headline'] = $content['title'];
        $content['image'] = (string) ($setting->image_path ?? ($content['image'] ?? ''));
        $content['items'] = $items->map(fn ($item) => [
            'q' => (string) ($item->question ?? ''),
            'a' => (string) ($item->answer ?? ''),
        ])->toArray();

        return $content;
    }

    public function getBlogHeaderContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('blogHeaderSetting')
            ? $this->blogHeaderSetting
            : $this->blogHeaderSetting()->first();

        if (! $setting) {
            return $content;
        }

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['linkText'] = (string) ($setting->link_text ?? ($content['linkText'] ?? ($content['ctaText'] ?? '')));
        $content['ctaText'] = $content['linkText'];
        $content['linkUrl'] = (string) ($setting->link_url ?? ($content['linkUrl'] ?? ($content['ctaUrl'] ?? '')));
        $content['ctaUrl'] = $content['linkUrl'];
        $content['image'] = (string) ($setting->image_path ?? ($content['image'] ?? ''));

        return $content;
    }

    public function getCoverageContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('coverageSetting')
            ? $this->coverageSetting
            : $this->coverageSetting()->with('cards')->first();

        if (! $setting) {
            return $content;
        }

        $cards = $setting->relationLoaded('cards')
            ? $setting->cards
            : $setting->cards()->orderBy('sort_order')->get();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ''));
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ''));
        $content['cards'] = $cards->map(fn ($card) => [
            'image' => (string) ($card->image_path ?? ''),
            'title' => (string) ($card->title ?? ''),
            'link' => (string) ($card->link_url ?? '#'),
        ])->toArray();

        return $content;
    }

    public function getPricingPlansContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('pricingPlanSetting')
            ? $this->pricingPlanSetting
            : $this->pricingPlanSetting()->with('cards')->first();

        if (! $setting) {
            return $content;
        }

        $cards = $setting->relationLoaded('cards')
            ? $setting->cards
            : $setting->cards()->orderBy('sort_order')->get();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ''));
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ''));
        $content['cards'] = $cards->map(function ($card) {
            $features = is_array($card->features) ? $card->features : [];
            $normalizedFeatures = collect($features)
                ->map(fn ($line) => trim((string) $line))
                ->filter(fn ($line) => $line !== '')
                ->values()
                ->toArray();

            return [
                'badge' => (string) ($card->badge ?? 'Any Device'),
                'planTitle' => (string) ($card->plan_title ?? ''),
                'planSubtitle' => (string) ($card->plan_subtitle ?? ''),
                'deviceImage' => (string) ($card->top_image_path ?? ''),
                'backgroundImage' => (string) ($card->background_image_path ?? ''),
                'features' => $normalizedFeatures,
                'buttonText' => (string) ($card->button_text ?? 'Contact Us'),
                'buttonUrl' => (string) ($card->button_url ?? '/contact'),
            ];
        })->toArray();

        return $content;
    }

    public function getOurContentContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('ourContentSetting')
            ? $this->ourContentSetting
            : $this->ourContentSetting()->with('listItems')->first();

        if (! $setting) {
            return $content;
        }

        $items = $setting->relationLoaded('listItems')
            ? $setting->listItems
            : $setting->listItems()->orderBy('sort_order')->get();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['body'] = (string) ($setting->body_text ?? ($content['body'] ?? ($content['description'] ?? '')));
        $content['description'] = $content['body'];
        $content['paragraph2'] = (string) ($setting->secondary_text ?? ($content['paragraph2'] ?? ''));
        $content['image'] = (string) ($setting->image_path ?? ($content['image'] ?? ''));
        $content['ctaText'] = (string) ($setting->cta_text ?? ($content['ctaText'] ?? ($content['linkText'] ?? '')));
        $content['linkText'] = $content['ctaText'];
        $content['ctaUrl'] = (string) ($setting->cta_url ?? ($content['ctaUrl'] ?? ($content['linkUrl'] ?? '')));
        $content['linkUrl'] = $content['ctaUrl'];
        $content['list'] = $items
            ->map(fn ($item) => (string) ($item->text ?? ''))
            ->filter(fn ($text) => trim($text) !== '')
            ->values()
            ->toArray();

        return $content;
    }

    public function getPoweringDailyLifeContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('poweringDailyLifeSetting')
            ? $this->poweringDailyLifeSetting
            : $this->poweringDailyLifeSetting()->with('items')->first();

        if (! $setting) {
            return $content;
        }

        $items = $setting->relationLoaded('items')
            ? $setting->items
            : $setting->items()->orderBy('sort_order')->get();

        $features = $items
            ->where('item_type', 'feature')
            ->sortBy('sort_order')
            ->map(fn ($item) => (string) ($item->text ?? ''))
            ->filter(fn ($line) => trim($line) !== '')
            ->values()
            ->toArray();

        $sidebar = $items
            ->where('item_type', 'sidebar')
            ->sortBy('sort_order')
            ->map(fn ($item) => (string) ($item->text ?? ''))
            ->filter(fn ($line) => trim($line) !== '')
            ->values()
            ->toArray();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['image'] = (string) ($setting->image_path ?? ($content['image'] ?? ''));
        $content['priceLabel'] = (string) ($setting->price_label ?? ($content['priceLabel'] ?? ''));
        $content['priceSubLabel'] = (string) ($setting->price_sub_label ?? ($content['priceSubLabel'] ?? ''));
        $content['priceAmount'] = (string) ($setting->price_amount ?? ($content['priceAmount'] ?? ''));
        $content['heading'] = (string) ($setting->heading ?? ($content['heading'] ?? ''));
        $content['body'] = (string) ($setting->body_text ?? ($content['body'] ?? ($content['description'] ?? '')));
        $content['description'] = $content['body'];
        $content['ctaText'] = (string) ($setting->cta_text ?? ($content['ctaText'] ?? ($content['linkText'] ?? '')));
        $content['linkText'] = $content['ctaText'];
        $content['ctaUrl'] = (string) ($setting->cta_url ?? ($content['ctaUrl'] ?? ($content['linkUrl'] ?? '')));
        $content['linkUrl'] = $content['ctaUrl'];
        $content['list'] = $features;
        $content['sidebarItems'] = $sidebar;

        return $content;
    }

    public function getMissionVisionContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $mv = $this->relationLoaded('missionVision')
            ? $this->missionVision
            : $this->missionVision()->with('items')->first();

        if (! $mv) {
            return $content;
        }

        $items = $mv->relationLoaded('items')
            ? $mv->items
            : $mv->items()->orderBy('sort_order')->get();

        $content['missionLabel'] = (string) ($mv->mission_label ?? ($content['missionLabel'] ?? ''));
        $content['missionTitle'] = (string) ($mv->mission_title ?? ($content['missionTitle'] ?? ''));
        $content['missionImage'] = (string) ($mv->mission_image ?? ($content['missionImage'] ?? ''));
        $content['visionLabel'] = (string) ($mv->vision_label ?? ($content['visionLabel'] ?? ''));
        $content['visionTitle'] = (string) ($mv->vision_title ?? ($content['visionTitle'] ?? ''));
        $content['visionImage'] = (string) ($mv->vision_image ?? ($content['visionImage'] ?? ''));
        $content['ctaText'] = (string) ($mv->button_text ?? ($content['ctaText'] ?? ($content['linkText'] ?? '')));
        $content['linkText'] = $content['ctaText'];
        $content['ctaUrl'] = (string) ($mv->button_url ?? ($content['ctaUrl'] ?? ($content['linkUrl'] ?? '')));
        $content['linkUrl'] = $content['ctaUrl'];

        $missionList = $items
            ->where('item_type', 'mission')
            ->sortBy('sort_order')
            ->map(fn ($item) => (string) ($item->text ?? ''))
            ->filter(fn ($line) => trim($line) !== '')
            ->values()
            ->toArray();

        $visionList = $items
            ->where('item_type', 'vision')
            ->sortBy('sort_order')
            ->map(fn ($item) => [
                'title' => (string) ($item->title ?? ''),
                'desc' => (string) ($item->description ?? ''),
            ])
            ->filter(fn ($item) => trim($item['title']) !== '' || trim($item['desc']) !== '')
            ->values()
            ->toArray();

        if ($missionList !== []) {
            $content['missionList'] = $missionList;
        }
        if ($visionList !== []) {
            $content['visionList'] = $visionList;
        }

        return $content;
    }

    public function getBrandCarouselContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $logos = $this->relationLoaded('brandCarouselLogos')
            ? $this->brandCarouselLogos
            : $this->brandCarouselLogos()->orderBy('sort_order')->get();

        if ($logos->isEmpty()) {
            return $content;
        }

        $images = $logos
            ->map(fn ($logo) => (string) ($logo->image_path ?? ''))
            ->filter(fn ($path) => trim($path) !== '')
            ->values()
            ->toArray();

        if ($images !== []) {
            $content['images'] = $images;
        }

        return $content;
    }

    public function getEnjoyContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('enjoySectionSetting')
            ? $this->enjoySectionSetting
            : $this->enjoySectionSetting()->with('images')->first();

        if (! $setting) {
            return $content;
        }

        $images = $setting->relationLoaded('images')
            ? $setting->images
            : $setting->images()->orderBy('sort_order')->get();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['subtitle'] = (string) ($setting->subtitle ?? ($content['subtitle'] ?? ($content['description'] ?? '')));
        $content['description'] = $content['subtitle'];
        $content['body'] = (string) ($setting->body_text ?? ($content['body'] ?? $content['subtitle']));
        $content['image'] = (string) ($setting->image_path ?? ($content['image'] ?? ''));
        $content['promoText'] = (string) ($setting->promo_text ?? ($content['promoText'] ?? ''));
        $content['priceBoxLabel'] = (string) ($setting->price_box_label ?? ($content['priceBoxLabel'] ?? ''));
        $content['priceAmount'] = (string) ($setting->price_amount ?? ($content['priceAmount'] ?? ''));
        $content['priceLabel'] = (string) ($setting->price_label ?? ($content['priceLabel'] ?? ''));
        $content['prepaidTitle'] = (string) ($setting->prepaid_title ?? ($content['prepaidTitle'] ?? ''));
        $content['prepaidSubtitle'] = (string) ($setting->prepaid_subtitle ?? ($content['prepaidSubtitle'] ?? ''));
        $content['prepaidLinkText'] = (string) ($setting->prepaid_link_text ?? ($content['prepaidLinkText'] ?? ''));
        $content['prepaidLinkUrl'] = (string) ($setting->prepaid_link_url ?? ($content['prepaidLinkUrl'] ?? ''));
        $content['ctaText'] = (string) ($setting->cta_text ?? ($content['ctaText'] ?? ($content['linkText'] ?? '')));
        $content['linkText'] = $content['ctaText'];
        $content['ctaUrl'] = (string) ($setting->cta_url ?? ($content['ctaUrl'] ?? ($content['linkUrl'] ?? '')));
        $content['linkUrl'] = $content['ctaUrl'];
        $content['images'] = $images
            ->map(fn ($image) => (string) ($image->image_path ?? ''))
            ->filter(fn ($src) => trim($src) !== '')
            ->values()
            ->take(12)
            ->toArray();

        return $content;
    }

    public function getTrialCtaContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('trialCtaSetting')
            ? $this->trialCtaSetting
            : $this->trialCtaSetting()->first();

        if (! $setting) {
            return $content;
        }

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['subtitle'] = (string) ($setting->subtitle ?? ($content['subtitle'] ?? ($content['description'] ?? '')));
        $content['description'] = $content['subtitle'];
        $content['pricePrefix'] = (string) ($setting->price_prefix ?? ($content['pricePrefix'] ?? ''));
        $content['priceSuffix'] = (string) ($setting->price_suffix ?? ($content['priceSuffix'] ?? ''));
        $content['priceNote'] = (string) ($setting->price_note ?? ($content['priceNote'] ?? ''));
        $content['ctaText'] = (string) ($setting->primary_button_text ?? ($content['ctaText'] ?? ($content['linkText'] ?? '')));
        $content['linkText'] = $content['ctaText'];
        $content['ctaUrl'] = (string) ($setting->primary_button_url ?? ($content['ctaUrl'] ?? ($content['linkUrl'] ?? '')));
        $content['linkUrl'] = $content['ctaUrl'];
        $content['secondaryCtaText'] = (string) ($setting->secondary_button_text ?? ($content['secondaryCtaText'] ?? ''));
        $content['secondaryCtaUrl'] = (string) ($setting->secondary_button_url ?? ($content['secondaryCtaUrl'] ?? ''));
        $content['backgroundImage'] = (string) ($setting->background_image_path ?? ($content['backgroundImage'] ?? ($content['image'] ?? '')));
        $content['image'] = $content['backgroundImage'];
        $content['shapeImage'] = (string) ($setting->shape_image_path ?? ($content['shapeImage'] ?? ($content['secondary_image'] ?? '')));
        $content['secondary_image'] = $content['shapeImage'];

        return $content;
    }

    public function getBenefitsContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('benefitSectionSetting')
            ? $this->benefitSectionSetting
            : $this->benefitSectionSetting()->with('items')->first();

        if (! $setting) {
            return $content;
        }

        $items = $setting->relationLoaded('items')
            ? $setting->items
            : $setting->items()->orderBy('sort_order')->get();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['image'] = (string) ($setting->image_path ?? ($content['image'] ?? ''));
        $content['badgeLabel'] = (string) ($setting->badge_label ?? ($content['badgeLabel'] ?? ''));
        $content['badgeValue'] = (string) ($setting->badge_value ?? ($content['badgeValue'] ?? ''));
        $content['items'] = $items->map(fn ($item) => [
            'icon' => (string) ($item->icon ?? 'satellite'),
            'title' => (string) ($item->title ?? ''),
            'desc' => (string) ($item->description ?? ''),
        ])->toArray();

        return $content;
    }

    public function getBenefitsStatsContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('benefitsStatsSetting')
            ? $this->benefitsStatsSetting
            : $this->benefitsStatsSetting()->with('items')->first();

        if (! $setting) {
            return $content;
        }

        $items = $setting->relationLoaded('items')
            ? $setting->items
            : $setting->items()->orderBy('sort_order')->get();

        $content['stats'] = $items->map(fn ($item) => [
            'target' => (float) ($item->target_value ?? 0),
            'displayValue' => (string) ($item->display_value ?? ''),
            'label' => (string) ($item->label ?? ''),
        ])->toArray();

        return $content;
    }

    public function getHomeHeroContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('homeHeroSetting')
            ? $this->homeHeroSetting
            : $this->homeHeroSetting()->with('checklistItems')->first();

        if (! $setting) {
            return $content;
        }

        $checklist = $setting->relationLoaded('checklistItems')
            ? $setting->checklistItems
            : $setting->checklistItems()->orderBy('sort_order')->get();

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ''));
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ''));
        $content['subtitle'] = (string) ($setting->subtitle ?? ($content['subtitle'] ?? ''));
        $content['searchPlaceholder'] = (string) ($setting->search_placeholder ?? ($content['searchPlaceholder'] ?? ''));
        $content['ctaText'] = (string) ($setting->cta_text ?? ($content['ctaText'] ?? ''));
        $content['linkText'] = (string) ($setting->cta_text ?? ($content['linkText'] ?? ''));
        $content['ctaUrl'] = (string) ($setting->cta_url ?? ($content['ctaUrl'] ?? ''));
        $content['linkUrl'] = (string) ($setting->cta_url ?? ($content['linkUrl'] ?? ''));
        $content['checklist'] = $checklist
            ->map(fn ($item) => (string) ($item->text ?? ''))
            ->filter(fn ($text) => trim($text) !== '')
            ->values()
            ->toArray();

        return $content;
    }

    public function getHomeDeviceLogosContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $logos = $this->relationLoaded('homeDeviceLogos')
            ? $this->homeDeviceLogos
            : $this->homeDeviceLogos()->orderBy('sort_order')->get();

        if ($logos->isEmpty()) {
            return $content;
        }

        $content['logos'] = $logos
            ->map(fn ($logo) => [
                'src' => (string) ($logo->image_path ?? ''),
                'alt' => 'Device logo',
            ])
            ->filter(fn ($logo) => trim((string) ($logo['src'] ?? '')) !== '')
            ->values()
            ->toArray();

        return $content;
    }

    public function getHeroBannerContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('heroBannerSetting')
            ? $this->heroBannerSetting
            : $this->heroBannerSetting()->first();

        if (! $setting) {
            return $content;
        }

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['subtitle'] = (string) ($setting->subtitle ?? ($content['subtitle'] ?? ($content['body'] ?? ($content['description'] ?? ''))));
        $content['body'] = $content['subtitle'];
        $content['description'] = $content['subtitle'];
        $content['image'] = (string) ($setting->image_path ?? ($content['image'] ?? ''));
        $content['ctaText'] = (string) ($setting->cta_text ?? ($content['ctaText'] ?? ($content['linkText'] ?? '')));
        $content['linkText'] = $content['ctaText'];
        $content['ctaUrl'] = (string) ($setting->cta_url ?? ($content['ctaUrl'] ?? ($content['linkUrl'] ?? '')));
        $content['linkUrl'] = $content['ctaUrl'];

        return $content;
    }

    public function getWhoWeAreContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('whoWeAreSetting')
            ? $this->whoWeAreSetting
            : $this->whoWeAreSetting()->with('listItems')->first();

        if (! $setting) {
            return $content;
        }

        $items = $setting->relationLoaded('listItems')
            ? $setting->listItems
            : $setting->listItems()->orderBy('sort_order')->get();
        $slug = (string) ($this->page?->slug ?? '');

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['body'] = (string) ($setting->body_text ?? ($content['body'] ?? ''));
        $content['description'] = $content['body'];
        $content['ctaText'] = (string) ($setting->cta_text ?? ($content['ctaText'] ?? ''));
        $content['linkText'] = (string) ($setting->cta_text ?? ($content['linkText'] ?? ''));
        $content['ctaUrl'] = (string) ($setting->cta_url ?? ($content['ctaUrl'] ?? ''));
        $content['linkUrl'] = (string) ($setting->cta_url ?? ($content['linkUrl'] ?? ''));
        $content['list'] = $items
            ->map(fn ($item) => (string) ($item->text ?? ''))
            ->filter(fn ($text) => trim($text) !== '')
            ->values()
            ->toArray();

        if ($slug === 'welcome') {
            $content['image2'] = (string) ($setting->primary_image_path ?? ($content['image2'] ?? ''));
            $content['image3'] = (string) ($setting->secondary_image_path ?? ($content['image3'] ?? ''));
        } else {
            $content['image1'] = (string) ($setting->primary_image_path ?? ($content['image1'] ?? ($content['image'] ?? '')));
            $content['image2'] = (string) ($setting->secondary_image_path ?? ($content['image2'] ?? ''));
            $content['image3'] = (string) ($setting->tertiary_image_path ?? ($content['image3'] ?? ''));
        }

        return $content;
    }

    /**
     * Normalized rows from hero_marquee_images table.
     *
     * @return array<string, array<int, string>>
     */
    public function getHeroMarqueeRows(): array
    {
        $rows = [
            'row1' => ['', '', ''],
            'row2' => ['', '', ''],
            'row3' => ['', '', ''],
        ];

        $items = $this->relationLoaded('heroMarqueeImages')
            ? $this->heroMarqueeImages
            : $this->heroMarqueeImages()->get();

        foreach ($items as $item) {
            $row = (string) $item->row_key;
            $index = (int) $item->slot_index;
            if (isset($rows[$row]) && $index >= 0 && $index < 3) {
                $rows[$row][$index] = (string) ($item->image_path ?? '');
            }
        }

        return $rows;
    }

    /**
     * @return array<int, array{type:string,title:string,lines:array<int,string>}>
     */
    public function getContactCardsArray(): array
    {
        $cards = $this->relationLoaded('contactCards')
            ? $this->contactCards
            : $this->contactCards()->with('lines')->get();

        return $cards->map(function ($card) {
            $lines = $card->relationLoaded('lines')
                ? $card->lines
                : $card->lines()->orderBy('sort_order')->get();

            return [
                'type' => (string) $card->card_type,
                'title' => (string) $card->title,
                'lines' => $lines->map(fn ($line) => (string) $line->line_text)->toArray(),
            ];
        })->toArray();
    }

    public function getContactCardsContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $cards = $this->getContactCardsArray();
        if ($cards === []) {
            $legacyCards = $content['cards'] ?? [];
            $cards = is_array($legacyCards) ? $legacyCards : [];
        }
        if ($cards !== []) {
            $content['cards'] = $cards;
        }

        return $content;
    }

    public function getContactMapEmbedContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $map = $this->relationLoaded('contactMapEmbed')
            ? $this->contactMapEmbed
            : $this->contactMapEmbed()->first();

        if ($map && trim((string) $map->embed_src) !== '') {
            $content['src'] = (string) $map->embed_src;
        }

        return $content;
    }

    public function getContactBlockContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('contactBlockSetting')
            ? $this->contactBlockSetting
            : $this->contactBlockSetting()->first();

        if (! $setting) {
            return $content;
        }

        $content['label'] = (string) ($setting->label ?? ($content['label'] ?? ($content['name'] ?? '')));
        $content['name'] = $content['label'];
        $content['title'] = (string) ($setting->title ?? ($content['title'] ?? ($content['headline'] ?? '')));
        $content['headline'] = $content['title'];
        $content['description'] = (string) ($setting->body_text ?? ($content['description'] ?? ($content['body'] ?? ($content['subtitle'] ?? ''))));
        $content['body'] = $content['description'];
        $content['subtitle'] = $content['description'];

        return $content;
    }

    public function getChannelListSearchContentArray(): array
    {
        $content = (array) ($this->content ?? []);
        $setting = $this->relationLoaded('channelListSearchSetting')
            ? $this->channelListSearchSetting
            : $this->channelListSearchSetting()->first();

        if (! $setting) {
            return $content;
        }

        $content['placeholder'] = (string) ($setting->placeholder ?? ($content['placeholder'] ?? ''));

        return $content;
    }
}
