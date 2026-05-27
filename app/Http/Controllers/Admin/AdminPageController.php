<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Channel;
use App\Models\ChannelListSearchSetting;
use App\Models\ContactBlockSetting;
use App\Models\ChannelListSidebarSetting;
use App\Models\BenefitSectionItem;
use App\Models\BenefitSectionSetting;
use App\Models\BenefitsStatsItem;
use App\Models\BenefitsStatsSetting;
use App\Models\BlogHeaderSetting;
use App\Models\BrandCarouselLogo;
use App\Models\CoverageCard;
use App\Models\CoverageSetting;
use App\Models\ContactCard;
use App\Models\ContactCardLine;
use App\Models\ContactMapEmbed;
use App\Models\EnjoySectionImage;
use App\Models\EnjoySectionSetting;
use App\Models\FaqSectionItem;
use App\Models\FaqSectionSetting;
use App\Models\HeroBannerSetting;
use App\Models\HeroMarqueeImage;
use App\Models\HomeDeviceLogo;
use App\Models\HomeHeroChecklistItem;
use App\Models\HomeHeroSetting;
use App\Models\MissionVision;
use App\Models\MissionVisionItem;
use App\Models\OurContentListItem;
use App\Models\OurContentSetting;
use App\Models\Page;
use App\Models\PageSection;
use App\Models\PoweringDailyLifeItem;
use App\Models\PoweringDailyLifeSetting;
use App\Models\PricingPlanCard;
use App\Models\PricingPlanSetting;
use App\Models\SidebarMenu;
use App\Models\Section;
use App\Models\SectionContent;
use App\Models\ServicesIntroCard;
use App\Models\ServicesIntroSetting;
use App\Models\SetupGuideSectionItem;
use App\Models\SetupGuideSectionSetting;
use App\Models\TrialCtaSetting;
use App\Models\WhoWeAreListItem;
use App\Models\WhoWeAreSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminPageController extends Controller
{
    public function index(): Response
    {
        $pages = Page::withCount('sections')
            ->whereIn('slug', Page::MAIN_SLUGS)
            ->orderBy('title')
            ->get();

        return Inertia::render('Admin/Pages/Index', [
            'pages' => $pages,
        ]);
    }

    public function edit(Page $page): Response
    {
        $page->load([
            'sections' => function ($q) {
                $q->with([
                    'sidebarMenus',
                    'channels.sidebarMenu',
                    'missionVision.items',
                    'brandCarouselLogos',
                    'heroMarqueeImages',
                    'homeHeroSetting.checklistItems',
                    'heroBannerSetting',
                    'homeDeviceLogos',
                    'whoWeAreSetting.listItems',
                    'coverageSetting.cards',
                    'pricingPlanSetting.cards',
                    'ourContentSetting.listItems',
                    'poweringDailyLifeSetting.items',
                    'enjoySectionSetting.images',
                    'trialCtaSetting',
                    'benefitSectionSetting.items',
                    'benefitsStatsSetting.items',
                    'servicesIntroSetting.cards',
                    'faqSectionSetting.items',
                    'blogHeaderSetting',
                    'setupGuideSectionSetting.items',
                    'contactCards.lines',
                    'contactMapEmbed',
                    'contactBlockSetting',
                    'channelListSearchSetting',
                    'channelListHeaderSetting',
                    'channelListSidebarSetting',
                ]);
            },
            'genericSections.contents',
        ]);

        $genericByKey = $page->genericSections
            ->keyBy('key')
            ->map(fn ($s) => $s->toContentArray());

        foreach ($page->sections as $section) {
            $normalizedContent = (array) ($genericByKey->get($section->key) ?? []);
            if ($normalizedContent !== []) {
                $section->content = array_merge((array) ($section->content ?? []), $normalizedContent);
            }

            if ($page->slug === 'setup-guide' && in_array($section->key, ['hero', 'intro', 'steps', 'android_section', 'cta_banner'], true)) {
                $section->content = $section->getSetupGuideSectionContentArray();
            }
            if ($section->key === 'who_we_are') {
                $section->loadMissing('page');
                $section->content = $section->getWhoWeAreContentArray();
            }
            if ($page->slug === 'welcome' && $section->key === 'hero') {
                $section->content = $section->getHomeHeroContentArray();
            }
            if ($page->slug !== 'welcome' && $page->slug !== 'setup-guide' && $section->key === 'hero') {
                $section->content = $section->getHeroBannerContentArray();
            }
            if ($page->slug === 'welcome' && $section->key === 'device_logos') {
                $section->content = $section->getHomeDeviceLogosContentArray();
            }
            if ($section->key === 'services_intro') {
                $section->content = $section->getServicesIntroContentArray();
            }
            if ($section->key === 'coverages') {
                $section->content = $section->getCoverageContentArray();
            }
            if ($section->key === 'pricing_plans') {
                $section->content = $section->getPricingPlansContentArray();
            }
            if ($section->key === 'our_content') {
                $section->content = $section->getOurContentContentArray();
            }
            if ($section->key === 'powering_daily_life') {
                $section->content = $section->getPoweringDailyLifeContentArray();
            }
            if ($section->key === 'mission_vision') {
                $section->content = $section->getMissionVisionContentArray();
            }
            if ($section->key === 'brand_carousel') {
                $section->content = $section->getBrandCarouselContentArray();
            }
            if ($section->key === 'enjoy') {
                $section->content = $section->getEnjoyContentArray();
            }
            if ($section->key === 'trial_cta') {
                $section->content = $section->getTrialCtaContentArray();
            }
            if ($section->key === 'benefits') {
                $section->content = $section->getBenefitsContentArray();
            }
            if ($section->key === 'benefits_stats') {
                $section->content = $section->getBenefitsStatsContentArray();
            }
            if ($section->key === 'faq') {
                $section->content = $section->getFaqContentArray();
            }
            if ($section->key === 'blog_header') {
                $section->content = $section->getBlogHeaderContentArray();
            }

            if ($section->key === 'sidebar' && $page->slug === 'channel-list' && $section->relationLoaded('sidebarMenus')) {
                $content = $section->content ?? [];
                $content['categories'] = $section->sidebarMenus->map(fn ($m) => [
                    'id' => $m->menu_id,
                    'label' => $m->label,
                    'count' => $section->channels->where('sidebar_menu_id', $m->id)->count(),
                ])->toArray();
                $content['channels'] = $section->channels->map(fn ($c) => [
                    'id' => $c->id,
                    'name' => $c->name,
                    'image' => (isset($c->image) && $c->image !== '' && strtolower((string) $c->image) !== 'null') ? (string) $c->image : '',
                    'popular' => (bool) ($c->is_popular ?? false),
                    'hd' => (bool) ($c->is_hd ?? false),
                    'news' => (bool) ($c->is_news ?? false),
                    'category' => $c->sidebarMenu->menu_id,
                ])->toArray();
                $section->content = $content;
            }

            // mission_vision and brand_carousel use dedicated getters above

            if ($section->key === 'hero_marquee_images') {
                $existing = (array) ($section->content ?? []);
                unset($existing['row1'], $existing['row2'], $existing['row3'], $existing['row2_left'], $existing['row2_center'], $existing['row2_right']);
                $section->content = array_merge($existing, $this->getHeroMarqueeRows($section));
            }

            if ($page->slug === 'channel-list' && $section->key === 'header') {
                $existing = (array) ($section->content ?? []);
                $setting = $section->channelListHeaderSetting;
                if ($setting) {
                    $existing['mainTitle'] = $setting->main_title ?? ($existing['mainTitle'] ?? '');
                    $existing['subtitle'] = $setting->subtitle ?? ($existing['subtitle'] ?? '');
                    $existing['titleLine1'] = $existing['mainTitle'] ?? '';
                    $existing['titleLine2'] = '';
                    $existing['titleLine3'] = '';
                }
                $section->content = $existing;
            }

            if ($page->slug === 'channel-list' && $section->key === 'sidebar') {
                $existing = (array) ($section->content ?? []);
                $setting = $section->channelListSidebarSetting;
                if ($setting) {
                    $existing['brandSubtitle'] = $setting->brand_subtitle ?? ($existing['brandSubtitle'] ?? '');
                    $existing['browseLabel'] = $setting->browse_label ?? ($existing['browseLabel'] ?? '');
                    $existing['categoriesLabel'] = $setting->categories_label ?? ($existing['categoriesLabel'] ?? '');
                }
                $section->content = $existing;
            }

            if ($section->key === 'contact_cards') {
                $section->content = $section->getContactCardsContentArray();
            }

            if ($section->key === 'map_embed') {
                $section->content = $section->getContactMapEmbedContentArray();
            }

            if (in_array($section->key, ['contact_intro', 'form_intro'], true)) {
                $section->content = $section->getContactBlockContentArray();
            }

            if ($page->slug === 'channel-list' && $section->key === 'search') {
                $section->content = $section->getChannelListSearchContentArray();
            }
        }

        return Inertia::render('Admin/Pages/Edit', [
            'page' => $page,
        ]);
    }

    public function update(Request $request, Page $page): RedirectResponse
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'meta' => 'nullable|array',
        ]);

        $page->update($data);

        return back()->with('success', 'Page updated.');
    }

    public function updateSection(Request $request, Page $page, PageSection $section): RedirectResponse
    {
        $content = $request->input('content');
        if (is_array($content)) {
            $data = $request->validate([
                'content' => 'required|array',
                'order' => 'nullable|integer',
            ]);
        } else {
            $data = $request->validate([
                'name' => 'nullable|string|max:255',
                'headline' => 'nullable|string',
                'description' => 'nullable|string',
                'button_text' => 'nullable|string|max:255',
                'button_url' => 'nullable|string|max:500',
                'image' => 'nullable|string|max:500',
                'vision_image' => 'nullable|string|max:500',
                'secondary_image' => 'nullable|string|max:500',
                'mission_label' => 'nullable|string|max:255',
                'vision_label' => 'nullable|string|max:255',
                'mission_points' => 'nullable|string',
                'vision_points' => 'nullable|string',
                'mission_list' => 'nullable|string',
                'vision_list' => 'nullable|string',
                'who_we_are_image2' => 'nullable|string|max:500',
                'who_we_are_list' => 'nullable|string',
                'faq_items' => 'nullable|string',
                'coverages_cards' => 'nullable|string',
                'services_intro_cards' => 'nullable|string',
                'device_logos' => 'nullable|string',
                'pricing_cards' => 'nullable|string',
                'our_content_paragraph2' => 'nullable|string',
                'our_content_list' => 'nullable|string',
                'powering_daily_life_heading' => 'nullable|string|max:255',
                'powering_daily_life_body' => 'nullable|string',
                'powering_daily_life_list' => 'nullable|string',
                'powering_daily_life_sidebar_items' => 'nullable|string',
                'powering_daily_life_price_label' => 'nullable|string|max:255',
                'powering_daily_life_price_sub_label' => 'nullable|string|max:255',
                'powering_daily_life_price_amount' => 'nullable|string|max:255',
                'enjoy_images' => 'nullable|string',
                'enjoy_body' => 'nullable|string',
                'enjoy_promo_text' => 'nullable|string',
                'enjoy_price_box_label' => 'nullable|string|max:255',
                'enjoy_price_amount' => 'nullable|string|max:255',
                'enjoy_price_label' => 'nullable|string|max:255',
                'enjoy_prepaid_title' => 'nullable|string|max:255',
                'enjoy_prepaid_subtitle' => 'nullable|string|max:255',
                'enjoy_prepaid_link_text' => 'nullable|string|max:255',
                'enjoy_prepaid_link_url' => 'nullable|string|max:500',
                'benefits_items' => 'nullable|string',
                'benefits_stats_items' => 'nullable|string',
                'benefit_badge_label' => 'nullable|string|max:255',
                'benefit_badge_value' => 'nullable|string|max:255',
                'trial_secondary_button_text' => 'nullable|string|max:255',
                'trial_secondary_button_url' => 'nullable|string|max:500',
                'trial_price_prefix' => 'nullable|string|max:255',
                'trial_price_suffix' => 'nullable|string|max:255',
                'trial_price_note' => 'nullable|string|max:255',
                'steps_items' => 'nullable|string',
                'android_title' => 'nullable|string|max:255',
                'android_steps' => 'nullable|string',
                'android_download_url' => 'nullable|string|max:2000',
                'contact_cards' => 'nullable|string',
                'map_embed_src' => 'nullable|string|max:2000',
                'hero_marquee_images' => 'nullable|string',
                'brand_images' => 'nullable|string',
                'sidebar_categories' => 'nullable|string',
                'channel_items' => 'nullable|string',
                'order' => 'nullable|integer',
            ]);

            $existing = (array) ($section->content ?? []);
            $sectionKey = $section->key;

            if ($sectionKey === 'brand_carousel') {
                // Brand Carousel: brand_images JSON array → content.images
                $knownKeys = ['name', 'headline', 'title', 'image', 'images', 'body', 'subtitle', 'description', 'ctaText', 'linkText', 'ctaUrl', 'linkUrl'];
                $base = array_diff_key($existing, array_flip($knownKeys));

                $overrides = [];
                $name = trim((string) ($data['name'] ?? ''));
                if ($name !== '') {
                    $overrides['name'] = $name;
                }

                $images = [];
                $brandImagesJson = trim((string) ($data['brand_images'] ?? ''));
                if ($brandImagesJson !== '') {
                    $decoded = json_decode($brandImagesJson, true);
                    if (is_array($decoded)) {
                        $images = array_values(array_filter(array_map(
                            fn ($path) => trim((string) $path),
                            $decoded
                        )));
                    }
                } else {
                    $description = trim((string) ($data['description'] ?? ''));
                    $images = array_values(array_filter(array_map('trim', explode("\n", $description))));
                }

                $overrides['images'] = $images;

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistBrandCarouselData($section, (array) $data['content']);
            } elseif ($sectionKey === 'faq') {
                // FAQ: faq_items = JSON array of {q, a}, optional image
                $base = array_diff_key($existing, array_flip(['label', 'image', 'name', 'headline', 'title', 'body', 'subtitle', 'description', 'ctaText', 'linkText', 'ctaUrl', 'linkUrl']));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                }

                $title = trim((string) ($data['headline'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                    $overrides['headline'] = $title;
                }

                $json = trim((string) ($data['faq_items'] ?? ''));
                if ($json !== '') {
                    $decoded = json_decode($json, true);
                    if (is_array($decoded)) {
                        $items = [];
                        foreach ($decoded as $item) {
                            if (is_array($item)) {
                                $q = isset($item['q']) ? trim((string) $item['q']) : '';
                                $a = isset($item['a']) ? trim((string) $item['a']) : '';
                                if ($q !== '' || $a !== '') {
                                    $items[] = ['q' => $q, 'a' => $a];
                                }
                            }
                        }
                        $overrides['items'] = $items;
                    }
                }

                $image = trim((string) ($data['image'] ?? ''));
                if ($image !== '') {
                    $overrides['image'] = $image;
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistFaqSectionData($section, (array) $data['content']);
            } elseif ($sectionKey === 'blog_header') {
                $base = array_diff_key($existing, array_flip([
                    'label', 'name', 'title', 'headline', 'linkText', 'linkUrl', 'ctaText', 'ctaUrl',
                    'image', 'body', 'subtitle', 'description',
                ]));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                } elseif (isset($existing['label']) || isset($existing['name'])) {
                    $overrides['label'] = (string) ($existing['label'] ?? $existing['name'] ?? '');
                    $overrides['name'] = (string) ($existing['name'] ?? $existing['label'] ?? '');
                }

                $title = trim((string) ($data['headline'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                    $overrides['headline'] = $title;
                } elseif (isset($existing['title']) || isset($existing['headline'])) {
                    $overrides['title'] = (string) ($existing['title'] ?? $existing['headline'] ?? '');
                    $overrides['headline'] = (string) ($existing['headline'] ?? $existing['title'] ?? '');
                }

                $linkText = trim((string) ($data['button_text'] ?? ''));
                if ($linkText !== '') {
                    $overrides['linkText'] = $linkText;
                    $overrides['ctaText'] = $linkText;
                } elseif (isset($existing['linkText']) || isset($existing['ctaText'])) {
                    $overrides['linkText'] = (string) ($existing['linkText'] ?? $existing['ctaText'] ?? '');
                    $overrides['ctaText'] = (string) ($existing['ctaText'] ?? $existing['linkText'] ?? '');
                }

                $linkUrl = trim((string) ($data['button_url'] ?? ''));
                if ($linkUrl !== '') {
                    $overrides['linkUrl'] = $linkUrl;
                    $overrides['ctaUrl'] = $linkUrl;
                } elseif (isset($existing['linkUrl']) || isset($existing['ctaUrl'])) {
                    $overrides['linkUrl'] = (string) ($existing['linkUrl'] ?? $existing['ctaUrl'] ?? '');
                    $overrides['ctaUrl'] = (string) ($existing['ctaUrl'] ?? $existing['linkUrl'] ?? '');
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistBlogHeaderData($section, (array) $data['content']);
            } elseif ($sectionKey === 'mission_vision') {
                $name = trim((string) ($data['name'] ?? ''));
                $missionLabel = trim((string) ($data['mission_label'] ?? ''));
                $visionLabel = trim((string) ($data['vision_label'] ?? ''));
                $headline = trim((string) ($data['headline'] ?? ''));
                $description = trim((string) ($data['description'] ?? ''));
                $image = trim((string) ($data['image'] ?? ''));
                $visionImageInput = trim((string) ($data['vision_image'] ?? ''));
                $visionImage = $visionImageInput !== ''
                    ? $visionImageInput
                    : trim((string) ($data['secondary_image'] ?? ''));
                $buttonText = trim((string) ($data['button_text'] ?? ''));
                $buttonUrl = trim((string) ($data['button_url'] ?? ''));
                $missionList = [];
                $missionPointsJson = trim((string) ($data['mission_points'] ?? ''));
                if ($missionPointsJson !== '') {
                    $decoded = json_decode($missionPointsJson, true);
                    if (is_array($decoded)) {
                        foreach ($decoded as $item) {
                            $text = is_string($item)
                                ? trim($item)
                                : trim((string) ($item['text'] ?? $item['title'] ?? ''));
                            if ($text !== '') {
                                $missionList[] = $text;
                            }
                        }
                    }
                }

                $visionList = [];
                $visionPointsJson = trim((string) ($data['vision_points'] ?? ''));
                if ($visionPointsJson !== '') {
                    $decoded = json_decode($visionPointsJson, true);
                    if (is_array($decoded)) {
                        foreach ($decoded as $item) {
                            if (! is_array($item)) {
                                continue;
                            }
                            $title = trim((string) ($item['title'] ?? ''));
                            $desc = trim((string) ($item['desc'] ?? ''));
                            if ($title !== '' || $desc !== '') {
                                $visionList[] = [
                                    'title' => $title,
                                    'desc' => $desc,
                                ];
                            }
                        }
                    }
                }

                $knownKeys = [
                    'missionLabel', 'missionTitle', 'missionList', 'missionImage',
                    'visionLabel', 'visionTitle', 'visionList', 'visionImage',
                    'name', 'headline', 'title', 'image', 'body', 'subtitle', 'description',
                    'ctaText', 'linkText', 'ctaUrl', 'linkUrl',
                ];
                $base = array_diff_key($existing, array_flip($knownKeys));
                $overrides = [
                    'missionList' => $missionList,
                    'visionList' => $visionList,
                    'missionImage' => $image,
                    'visionImage' => $visionImage,
                ];

                if ($name !== '') {
                    $overrides['name'] = $name;
                }
                if ($missionLabel !== '') {
                    $overrides['missionLabel'] = $missionLabel;
                } elseif (isset($existing['missionLabel'])) {
                    $overrides['missionLabel'] = (string) $existing['missionLabel'];
                }
                if ($headline !== '') {
                    $overrides['missionTitle'] = $headline;
                } elseif (isset($existing['missionTitle'])) {
                    $overrides['missionTitle'] = (string) $existing['missionTitle'];
                }
                if ($visionLabel !== '') {
                    $overrides['visionLabel'] = $visionLabel;
                } elseif (isset($existing['visionLabel'])) {
                    $overrides['visionLabel'] = (string) $existing['visionLabel'];
                }
                if ($description !== '') {
                    $overrides['visionTitle'] = $description;
                } elseif (isset($existing['visionTitle'])) {
                    $overrides['visionTitle'] = (string) $existing['visionTitle'];
                }
                if ($buttonText !== '') {
                    $overrides['ctaText'] = $buttonText;
                    $overrides['linkText'] = $buttonText;
                } elseif (isset($existing['ctaText']) || isset($existing['linkText'])) {
                    $overrides['ctaText'] = (string) ($existing['ctaText'] ?? $existing['linkText'] ?? '');
                    $overrides['linkText'] = (string) ($existing['linkText'] ?? $existing['ctaText'] ?? '');
                }
                if ($buttonUrl !== '') {
                    $overrides['ctaUrl'] = $buttonUrl;
                    $overrides['linkUrl'] = $buttonUrl;
                } elseif (isset($existing['ctaUrl']) || isset($existing['linkUrl'])) {
                    $overrides['ctaUrl'] = (string) ($existing['ctaUrl'] ?? $existing['linkUrl'] ?? '');
                    $overrides['linkUrl'] = (string) ($existing['linkUrl'] ?? $existing['ctaUrl'] ?? '');
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistMissionVisionData($section, (array) $data['content']);
            } elseif ($sectionKey === 'benefits') {
                $base = array_diff_key($existing, array_flip([
                    'label',
                    'name',
                    'title',
                    'headline',
                    'subtitle',
                    'description',
                    'image',
                    'badgeLabel',
                    'badgeValue',
                    'items',
                ]));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                } elseif (isset($existing['label']) || isset($existing['name'])) {
                    $overrides['label'] = (string) ($existing['label'] ?? $existing['name'] ?? '');
                    $overrides['name'] = (string) ($existing['name'] ?? $existing['label'] ?? '');
                }

                $title = trim((string) ($data['headline'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                    $overrides['headline'] = $title;
                } elseif (isset($existing['title']) || isset($existing['headline'])) {
                    $overrides['title'] = (string) ($existing['title'] ?? $existing['headline'] ?? '');
                    $overrides['headline'] = (string) ($existing['headline'] ?? $existing['title'] ?? '');
                }

                $subtitle = trim((string) ($data['description'] ?? ''));
                if ($subtitle !== '') {
                    $overrides['subtitle'] = $subtitle;
                    $overrides['description'] = $subtitle;
                } elseif (isset($existing['subtitle']) || isset($existing['description'])) {
                    $overrides['subtitle'] = (string) ($existing['subtitle'] ?? $existing['description'] ?? '');
                    $overrides['description'] = (string) ($existing['description'] ?? $existing['subtitle'] ?? '');
                }

                $image = trim((string) ($data['image'] ?? ''));
                if ($image !== '') {
                    $overrides['image'] = $image;
                } elseif (isset($existing['image'])) {
                    $overrides['image'] = (string) $existing['image'];
                }

                $badgeLabel = trim((string) ($data['benefit_badge_label'] ?? ''));
                if ($badgeLabel !== '') {
                    $overrides['badgeLabel'] = $badgeLabel;
                } elseif (isset($existing['badgeLabel'])) {
                    $overrides['badgeLabel'] = (string) $existing['badgeLabel'];
                }

                $badgeValue = trim((string) ($data['benefit_badge_value'] ?? ''));
                if ($badgeValue !== '') {
                    $overrides['badgeValue'] = $badgeValue;
                } elseif (isset($existing['badgeValue'])) {
                    $overrides['badgeValue'] = (string) $existing['badgeValue'];
                }

                $itemsJson = trim((string) ($data['benefits_items'] ?? ''));
                if ($itemsJson !== '') {
                    $decoded = json_decode($itemsJson, true);
                    if (is_array($decoded)) {
                        $items = [];
                        foreach ($decoded as $item) {
                            if (! is_array($item)) {
                                continue;
                            }
                            $icon = trim((string) ($item['icon'] ?? 'satellite'));
                            $itemTitle = trim((string) ($item['title'] ?? ''));
                            $desc = trim((string) ($item['desc'] ?? ''));
                            if ($itemTitle !== '' || $desc !== '') {
                                $items[] = [
                                    'icon' => $icon !== '' ? $icon : 'satellite',
                                    'title' => $itemTitle,
                                    'desc' => $desc,
                                ];
                            }
                        }
                        $overrides['items'] = $items;
                    }
                } elseif (isset($existing['items']) && is_array($existing['items'])) {
                    $overrides['items'] = $existing['items'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistBenefitsData($section, (array) $data['content']);
            } elseif ($sectionKey === 'benefits_stats') {
                $base = array_diff_key($existing, array_flip(['stats']));
                $overrides = [];
                $statsJson = trim((string) ($data['benefits_stats_items'] ?? ''));
                if ($statsJson !== '') {
                    $decoded = json_decode($statsJson, true);
                    if (is_array($decoded)) {
                        $stats = [];
                        foreach ($decoded as $item) {
                            if (! is_array($item)) {
                                continue;
                            }
                            $label = trim((string) ($item['label'] ?? ''));
                            $displayValue = trim((string) ($item['displayValue'] ?? ($item['display_value'] ?? '')));
                            $targetRaw = $item['target'] ?? null;
                            $target = is_numeric($targetRaw) ? (float) $targetRaw : null;
                            if ($label !== '' || $displayValue !== '' || $target !== null) {
                                $stats[] = [
                                    'target' => $target ?? 0,
                                    'displayValue' => $displayValue,
                                    'label' => $label,
                                ];
                            }
                        }
                        $overrides['stats'] = $stats;
                    }
                } elseif (isset($existing['stats']) && is_array($existing['stats'])) {
                    $overrides['stats'] = $existing['stats'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistBenefitsStatsData($section, (array) $data['content']);
            } elseif ($sectionKey === 'coverages') {
                $base = array_diff_key($existing, array_flip(['name', 'headline', 'title', 'body', 'subtitle', 'description', 'image', 'ctaText', 'linkText', 'ctaUrl', 'linkUrl']));
                $overrides = [];

                $name = trim((string) ($data['name'] ?? ''));
                if ($name !== '') {
                    $overrides['name'] = $name;
                }

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['title'] = $headline;
                }

                $json = trim((string) ($data['coverages_cards'] ?? ''));
                if ($json !== '') {
                    $decoded = json_decode($json, true);
                    if (is_array($decoded)) {
                        $cards = [];
                        foreach ($decoded as $card) {
                            if (is_array($card)) {
                                $title = isset($card['title']) ? trim((string) $card['title']) : '';
                                $image = isset($card['image']) ? trim((string) $card['image']) : '';
                                $link = isset($card['link']) ? trim((string) $card['link']) : '';
                                if ($title !== '' || $image !== '' || $link !== '') {
                                    $cards[] = [
                                        'title' => $title,
                                        'image' => $image,
                                        'link' => $link !== '' ? $link : '#',
                                    ];
                                }
                            }
                        }
                        $overrides['cards'] = $cards;
                    }
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistCoverageData($section, (array) $data['content']);
            } elseif ($sectionKey === 'services_intro') {
                $base = array_diff_key($existing, array_flip([
                    'label',
                    'title',
                    'cards',
                    'name',
                    'headline',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['title'] = $headline;
                } elseif (isset($existing['title'])) {
                    $overrides['title'] = (string) $existing['title'];
                }

                $label = trim((string) ($data['description'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                } elseif (isset($existing['label'])) {
                    $overrides['label'] = (string) $existing['label'];
                }

                $json = trim((string) ($data['services_intro_cards'] ?? ''));
                if ($json !== '') {
                    $decoded = json_decode($json, true);
                    if (is_array($decoded)) {
                        $cards = [];
                        foreach ($decoded as $card) {
                            if (! is_array($card)) {
                                continue;
                            }
                            $icon = trim((string) ($card['icon'] ?? 'live_tv'));
                            $title = trim((string) ($card['title'] ?? ''));
                            $description = trim((string) ($card['description'] ?? ''));
                            $readMoreText = trim((string) ($card['readMoreText'] ?? 'Read More'));
                            $link = trim((string) ($card['link'] ?? '/about-us'));
                            if ($title !== '' || $description !== '') {
                                $cards[] = [
                                    'icon' => $icon !== '' ? $icon : 'live_tv',
                                    'title' => $title,
                                    'description' => $description,
                                    'readMoreText' => $readMoreText !== '' ? $readMoreText : 'Read More',
                                    'link' => $link !== '' ? $link : '/about-us',
                                ];
                            }
                        }
                        if ($cards !== []) {
                            $overrides['cards'] = $cards;
                        } elseif (isset($existing['cards']) && is_array($existing['cards'])) {
                            $overrides['cards'] = $existing['cards'];
                        }
                    }
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistServicesIntroData($section, (array) $data['content']);
            } elseif ($sectionKey === 'pricing_plans') {
                $base = array_diff_key($existing, array_flip([
                    'label',
                    'title',
                    'cards',
                    'name',
                    'headline',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['title'] = $headline;
                } elseif (isset($existing['title'])) {
                    $overrides['title'] = (string) $existing['title'];
                }

                $label = trim((string) ($data['description'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                } elseif (isset($existing['label'])) {
                    $overrides['label'] = (string) $existing['label'];
                }

                $cardsJson = trim((string) ($data['pricing_cards'] ?? ''));
                if ($cardsJson !== '') {
                    $decoded = json_decode($cardsJson, true);
                    if (is_array($decoded)) {
                        $cards = [];
                        foreach ($decoded as $card) {
                            if (! is_array($card)) {
                                continue;
                            }
                            $badge = trim((string) ($card['badge'] ?? 'Any Device'));
                            $planTitle = trim((string) ($card['planTitle'] ?? ''));
                            $planSubtitle = trim((string) ($card['planSubtitle'] ?? ''));
                            $deviceImage = trim((string) ($card['deviceImage'] ?? ''));
                            $backgroundImage = trim((string) ($card['backgroundImage'] ?? ''));
                            $buttonText = trim((string) ($card['buttonText'] ?? 'Contact Us'));
                            $buttonUrl = trim((string) ($card['buttonUrl'] ?? '/contact'));
                            $featuresRaw = $card['features'] ?? [];
                            $features = [];
                            if (is_array($featuresRaw)) {
                                foreach ($featuresRaw as $feature) {
                                    $featureText = trim((string) $feature);
                                    if ($featureText !== '') {
                                        $features[] = $featureText;
                                    }
                                }
                            }
                            if ($planTitle !== '' || $planSubtitle !== '' || $deviceImage !== '' || $backgroundImage !== '' || $features !== []) {
                                $cards[] = [
                                    'badge' => $badge !== '' ? $badge : 'Any Device',
                                    'planTitle' => $planTitle,
                                    'planSubtitle' => $planSubtitle,
                                    'deviceImage' => $deviceImage,
                                    'backgroundImage' => $backgroundImage,
                                    'features' => $features,
                                    'buttonText' => $buttonText !== '' ? $buttonText : 'Contact Us',
                                    'buttonUrl' => $buttonUrl !== '' ? $buttonUrl : '/contact',
                                ];
                            }
                        }
                        if ($cards !== []) {
                            $overrides['cards'] = $cards;
                        } elseif (isset($existing['cards']) && is_array($existing['cards'])) {
                            $overrides['cards'] = $existing['cards'];
                        }
                    }
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistPricingPlansData($section, (array) $data['content']);
            } elseif ($sectionKey === 'our_content') {
                $base = array_diff_key($existing, array_flip([
                    'label',
                    'name',
                    'title',
                    'headline',
                    'body',
                    'description',
                    'paragraph2',
                    'list',
                    'image',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                } elseif (isset($existing['label'])) {
                    $overrides['label'] = (string) $existing['label'];
                    $overrides['name'] = (string) ($existing['name'] ?? $existing['label']);
                }

                $title = trim((string) ($data['headline'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                    $overrides['headline'] = $title;
                } elseif (isset($existing['title'])) {
                    $overrides['title'] = (string) $existing['title'];
                    $overrides['headline'] = (string) ($existing['headline'] ?? $existing['title']);
                }

                $paragraph1 = trim((string) ($data['description'] ?? ''));
                if ($paragraph1 !== '') {
                    $overrides['body'] = $paragraph1;
                    $overrides['description'] = $paragraph1;
                } elseif (isset($existing['body']) || isset($existing['description'])) {
                    $overrides['body'] = (string) ($existing['body'] ?? $existing['description'] ?? '');
                    $overrides['description'] = (string) ($existing['description'] ?? $existing['body'] ?? '');
                }

                $paragraph2 = trim((string) ($data['our_content_paragraph2'] ?? ''));
                if ($paragraph2 !== '') {
                    $overrides['paragraph2'] = $paragraph2;
                } elseif (isset($existing['paragraph2'])) {
                    $overrides['paragraph2'] = (string) $existing['paragraph2'];
                }

                $listRaw = (string) ($data['our_content_list'] ?? '');
                if (trim($listRaw) !== '') {
                    $lines = array_values(array_filter(array_map(
                        fn ($line) => trim((string) $line),
                        preg_split('/\r\n|\r|\n/', $listRaw) ?: []
                    ), fn ($line) => $line !== ''));
                    $overrides['list'] = $lines;
                } elseif (isset($existing['list']) && is_array($existing['list'])) {
                    $overrides['list'] = $existing['list'];
                }

                $image = trim((string) ($data['image'] ?? ''));
                if ($image !== '') {
                    $overrides['image'] = $image;
                } elseif (isset($existing['image'])) {
                    $overrides['image'] = (string) $existing['image'];
                }

                $buttonText = trim((string) ($data['button_text'] ?? ''));
                if ($buttonText !== '') {
                    $overrides['ctaText'] = $buttonText;
                    $overrides['linkText'] = $buttonText;
                } elseif (isset($existing['ctaText']) || isset($existing['linkText'])) {
                    $overrides['ctaText'] = (string) ($existing['ctaText'] ?? $existing['linkText'] ?? '');
                    $overrides['linkText'] = (string) ($existing['linkText'] ?? $existing['ctaText'] ?? '');
                }

                $buttonUrl = trim((string) ($data['button_url'] ?? ''));
                if ($buttonUrl !== '') {
                    $overrides['ctaUrl'] = $buttonUrl;
                    $overrides['linkUrl'] = $buttonUrl;
                } elseif (isset($existing['ctaUrl']) || isset($existing['linkUrl'])) {
                    $overrides['ctaUrl'] = (string) ($existing['ctaUrl'] ?? $existing['linkUrl'] ?? '');
                    $overrides['linkUrl'] = (string) ($existing['linkUrl'] ?? $existing['ctaUrl'] ?? '');
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistOurContentData($section, (array) $data['content']);
            } elseif ($sectionKey === 'powering_daily_life') {
                $base = array_diff_key($existing, array_flip([
                    'label',
                    'name',
                    'title',
                    'headline',
                    'image',
                    'priceLabel',
                    'priceSubLabel',
                    'priceAmount',
                    'heading',
                    'body',
                    'description',
                    'list',
                    'sidebarItems',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                } elseif (isset($existing['label']) || isset($existing['name'])) {
                    $overrides['label'] = (string) ($existing['label'] ?? $existing['name'] ?? '');
                    $overrides['name'] = (string) ($existing['name'] ?? $existing['label'] ?? '');
                }

                $title = trim((string) ($data['headline'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                    $overrides['headline'] = $title;
                } elseif (isset($existing['title']) || isset($existing['headline'])) {
                    $overrides['title'] = (string) ($existing['title'] ?? $existing['headline'] ?? '');
                    $overrides['headline'] = (string) ($existing['headline'] ?? $existing['title'] ?? '');
                }

                $heading = trim((string) ($data['powering_daily_life_heading'] ?? ''));
                if ($heading !== '') {
                    $overrides['heading'] = $heading;
                } elseif (isset($existing['heading'])) {
                    $overrides['heading'] = (string) $existing['heading'];
                }

                $body = trim((string) ($data['powering_daily_life_body'] ?? ''));
                if ($body !== '') {
                    $overrides['body'] = $body;
                    $overrides['description'] = $body;
                } elseif (isset($existing['body']) || isset($existing['description'])) {
                    $overrides['body'] = (string) ($existing['body'] ?? $existing['description'] ?? '');
                    $overrides['description'] = (string) ($existing['description'] ?? $existing['body'] ?? '');
                }

                $featuresRaw = (string) ($data['powering_daily_life_list'] ?? '');
                if (trim($featuresRaw) !== '') {
                    $overrides['list'] = array_values(array_filter(array_map(
                        fn ($line) => trim((string) $line),
                        preg_split('/\r\n|\r|\n/', $featuresRaw) ?: []
                    ), fn ($line) => $line !== ''));
                } elseif (isset($existing['list']) && is_array($existing['list'])) {
                    $overrides['list'] = array_values(array_filter(array_map(
                        fn ($line) => trim((string) $line),
                        $existing['list']
                    )));
                }

                $sidebarRaw = (string) ($data['powering_daily_life_sidebar_items'] ?? '');
                if (trim($sidebarRaw) !== '') {
                    $overrides['sidebarItems'] = array_values(array_filter(array_map(
                        fn ($line) => trim((string) $line),
                        preg_split('/\r\n|\r|\n/', $sidebarRaw) ?: []
                    ), fn ($line) => $line !== ''));
                } elseif (isset($existing['sidebarItems']) && is_array($existing['sidebarItems'])) {
                    $overrides['sidebarItems'] = array_values(array_filter(array_map(
                        fn ($line) => trim((string) $line),
                        $existing['sidebarItems']
                    )));
                }

                $image = trim((string) ($data['image'] ?? ''));
                if ($image !== '') {
                    $overrides['image'] = $image;
                } elseif (isset($existing['image'])) {
                    $overrides['image'] = (string) $existing['image'];
                }

                $priceLabel = trim((string) ($data['powering_daily_life_price_label'] ?? ''));
                if ($priceLabel !== '') {
                    $overrides['priceLabel'] = $priceLabel;
                } elseif (isset($existing['priceLabel'])) {
                    $overrides['priceLabel'] = (string) $existing['priceLabel'];
                }

                $priceSubLabel = trim((string) ($data['powering_daily_life_price_sub_label'] ?? ''));
                if ($priceSubLabel !== '') {
                    $overrides['priceSubLabel'] = $priceSubLabel;
                } elseif (isset($existing['priceSubLabel'])) {
                    $overrides['priceSubLabel'] = (string) $existing['priceSubLabel'];
                }

                $priceAmount = trim((string) ($data['powering_daily_life_price_amount'] ?? ''));
                if ($priceAmount !== '') {
                    $overrides['priceAmount'] = $priceAmount;
                } elseif (isset($existing['priceAmount'])) {
                    $overrides['priceAmount'] = (string) $existing['priceAmount'];
                }

                $buttonText = trim((string) ($data['button_text'] ?? ''));
                if ($buttonText !== '') {
                    $overrides['ctaText'] = $buttonText;
                    $overrides['linkText'] = $buttonText;
                } elseif (isset($existing['ctaText']) || isset($existing['linkText'])) {
                    $overrides['ctaText'] = (string) ($existing['ctaText'] ?? $existing['linkText'] ?? '');
                    $overrides['linkText'] = (string) ($existing['linkText'] ?? $existing['ctaText'] ?? '');
                }

                $buttonUrl = trim((string) ($data['button_url'] ?? ''));
                if ($buttonUrl !== '') {
                    $overrides['ctaUrl'] = $buttonUrl;
                    $overrides['linkUrl'] = $buttonUrl;
                } elseif (isset($existing['ctaUrl']) || isset($existing['linkUrl'])) {
                    $overrides['ctaUrl'] = (string) ($existing['ctaUrl'] ?? $existing['linkUrl'] ?? '');
                    $overrides['linkUrl'] = (string) ($existing['linkUrl'] ?? $existing['ctaUrl'] ?? '');
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistPoweringDailyLifeData($section, (array) $data['content']);
            } elseif ($sectionKey === 'enjoy') {
                $base = array_diff_key($existing, array_flip([
                    'label',
                    'name',
                    'title',
                    'headline',
                    'subtitle',
                    'description',
                    'body',
                    'image',
                    'promoText',
                    'priceBoxLabel',
                    'priceAmount',
                    'priceLabel',
                    'prepaidTitle',
                    'prepaidSubtitle',
                    'prepaidLinkText',
                    'prepaidLinkUrl',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                    'images',
                ]));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                } elseif (isset($existing['label']) || isset($existing['name'])) {
                    $overrides['label'] = (string) ($existing['label'] ?? $existing['name'] ?? '');
                    $overrides['name'] = (string) ($existing['name'] ?? $existing['label'] ?? '');
                }

                $title = trim((string) ($data['headline'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                    $overrides['headline'] = $title;
                } elseif (isset($existing['title']) || isset($existing['headline'])) {
                    $overrides['title'] = (string) ($existing['title'] ?? $existing['headline'] ?? '');
                    $overrides['headline'] = (string) ($existing['headline'] ?? $existing['title'] ?? '');
                }

                $body = trim((string) ($data['enjoy_body'] ?? ($data['description'] ?? '')));
                $overrides['body'] = $body;
                $subtitle = trim((string) ($data['description'] ?? ''));
                if ($subtitle !== '') {
                    $overrides['subtitle'] = $subtitle;
                } elseif ($body !== '') {
                    $overrides['subtitle'] = $body;
                } elseif (isset($existing['subtitle']) || isset($existing['description'])) {
                    $overrides['subtitle'] = (string) ($existing['subtitle'] ?? $existing['description'] ?? '');
                }
                $overrides['description'] = $overrides['subtitle'] ?? $body;

                $overrides['image'] = trim((string) ($data['image'] ?? ''));
                $overrides['promoText'] = trim((string) ($data['enjoy_promo_text'] ?? ''));
                $overrides['priceBoxLabel'] = trim((string) ($data['enjoy_price_box_label'] ?? ''));
                $overrides['priceAmount'] = trim((string) ($data['enjoy_price_amount'] ?? ''));
                $overrides['priceLabel'] = trim((string) ($data['enjoy_price_label'] ?? ''));
                $overrides['prepaidTitle'] = trim((string) ($data['enjoy_prepaid_title'] ?? ''));
                $overrides['prepaidSubtitle'] = trim((string) ($data['enjoy_prepaid_subtitle'] ?? ''));
                $overrides['prepaidLinkText'] = trim((string) ($data['enjoy_prepaid_link_text'] ?? ''));
                $overrides['prepaidLinkUrl'] = trim((string) ($data['enjoy_prepaid_link_url'] ?? ''));

                $buttonText = trim((string) ($data['button_text'] ?? ''));
                if ($buttonText !== '') {
                    $overrides['ctaText'] = $buttonText;
                    $overrides['linkText'] = $buttonText;
                } elseif (isset($existing['ctaText']) || isset($existing['linkText'])) {
                    $overrides['ctaText'] = (string) ($existing['ctaText'] ?? $existing['linkText'] ?? '');
                    $overrides['linkText'] = (string) ($existing['linkText'] ?? $existing['ctaText'] ?? '');
                }

                $buttonUrl = trim((string) ($data['button_url'] ?? ''));
                if ($buttonUrl !== '') {
                    $overrides['ctaUrl'] = $buttonUrl;
                    $overrides['linkUrl'] = $buttonUrl;
                } elseif (isset($existing['ctaUrl']) || isset($existing['linkUrl'])) {
                    $overrides['ctaUrl'] = (string) ($existing['ctaUrl'] ?? $existing['linkUrl'] ?? '');
                    $overrides['linkUrl'] = (string) ($existing['linkUrl'] ?? $existing['ctaUrl'] ?? '');
                }

                $imagesJson = trim((string) ($data['enjoy_images'] ?? ''));
                if ($imagesJson !== '') {
                    $decoded = json_decode($imagesJson, true);
                    if (is_array($decoded)) {
                        $images = [];
                        foreach ($decoded as $img) {
                            $src = trim((string) $img);
                            if ($src !== '') {
                                $images[] = $src;
                                if (count($images) >= 12) {
                                    break;
                                }
                            }
                        }
                        $overrides['images'] = $images;
                    }
                } elseif (isset($existing['images']) && is_array($existing['images'])) {
                    $overrides['images'] = $existing['images'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistEnjoyData($section, (array) $data['content']);
            } elseif ($sectionKey === 'trial_cta') {
                $base = array_diff_key($existing, array_flip([
                    'label',
                    'name',
                    'title',
                    'headline',
                    'subtitle',
                    'description',
                    'pricePrefix',
                    'priceSuffix',
                    'priceNote',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                    'secondaryCtaText',
                    'secondaryCtaUrl',
                    'backgroundImage',
                    'shapeImage',
                    'image',
                    'secondary_image',
                ]));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                } elseif (isset($existing['label']) || isset($existing['name'])) {
                    $overrides['label'] = (string) ($existing['label'] ?? $existing['name'] ?? '');
                    $overrides['name'] = (string) ($existing['name'] ?? $existing['label'] ?? '');
                }

                $title = trim((string) ($data['headline'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                    $overrides['headline'] = $title;
                } elseif (isset($existing['title']) || isset($existing['headline'])) {
                    $overrides['title'] = (string) ($existing['title'] ?? $existing['headline'] ?? '');
                    $overrides['headline'] = (string) ($existing['headline'] ?? $existing['title'] ?? '');
                }

                $subtitle = trim((string) ($data['description'] ?? ''));
                if ($subtitle !== '') {
                    $overrides['subtitle'] = $subtitle;
                    $overrides['description'] = $subtitle;
                } elseif (isset($existing['subtitle']) || isset($existing['description'])) {
                    $overrides['subtitle'] = (string) ($existing['subtitle'] ?? $existing['description'] ?? '');
                    $overrides['description'] = (string) ($existing['description'] ?? $existing['subtitle'] ?? '');
                }

                $primaryText = trim((string) ($data['button_text'] ?? ''));
                if ($primaryText !== '') {
                    $overrides['ctaText'] = $primaryText;
                    $overrides['linkText'] = $primaryText;
                } elseif (isset($existing['ctaText']) || isset($existing['linkText'])) {
                    $overrides['ctaText'] = (string) ($existing['ctaText'] ?? $existing['linkText'] ?? '');
                    $overrides['linkText'] = (string) ($existing['linkText'] ?? $existing['ctaText'] ?? '');
                }

                $primaryUrl = trim((string) ($data['button_url'] ?? ''));
                if ($primaryUrl !== '') {
                    $overrides['ctaUrl'] = $primaryUrl;
                    $overrides['linkUrl'] = $primaryUrl;
                } elseif (isset($existing['ctaUrl']) || isset($existing['linkUrl'])) {
                    $overrides['ctaUrl'] = (string) ($existing['ctaUrl'] ?? $existing['linkUrl'] ?? '');
                    $overrides['linkUrl'] = (string) ($existing['linkUrl'] ?? $existing['ctaUrl'] ?? '');
                }

                $secondaryText = trim((string) ($data['trial_secondary_button_text'] ?? ''));
                if ($secondaryText !== '') {
                    $overrides['secondaryCtaText'] = $secondaryText;
                } elseif (isset($existing['secondaryCtaText'])) {
                    $overrides['secondaryCtaText'] = (string) $existing['secondaryCtaText'];
                }

                $secondaryUrl = trim((string) ($data['trial_secondary_button_url'] ?? ''));
                if ($secondaryUrl !== '') {
                    $overrides['secondaryCtaUrl'] = $secondaryUrl;
                } elseif (isset($existing['secondaryCtaUrl'])) {
                    $overrides['secondaryCtaUrl'] = (string) $existing['secondaryCtaUrl'];
                }

                $pricePrefix = trim((string) ($data['trial_price_prefix'] ?? ''));
                if ($pricePrefix !== '') {
                    $overrides['pricePrefix'] = $pricePrefix;
                } elseif (isset($existing['pricePrefix'])) {
                    $overrides['pricePrefix'] = (string) $existing['pricePrefix'];
                }

                $priceSuffix = trim((string) ($data['trial_price_suffix'] ?? ''));
                if ($priceSuffix !== '') {
                    $overrides['priceSuffix'] = $priceSuffix;
                } elseif (isset($existing['priceSuffix'])) {
                    $overrides['priceSuffix'] = (string) $existing['priceSuffix'];
                }

                $priceNote = trim((string) ($data['trial_price_note'] ?? ''));
                if ($priceNote !== '') {
                    $overrides['priceNote'] = $priceNote;
                } elseif (isset($existing['priceNote'])) {
                    $overrides['priceNote'] = (string) $existing['priceNote'];
                }

                $backgroundImage = trim((string) ($data['image'] ?? ''));
                if ($backgroundImage !== '') {
                    $overrides['backgroundImage'] = $backgroundImage;
                    $overrides['image'] = $backgroundImage;
                } elseif (isset($existing['backgroundImage']) || isset($existing['image'])) {
                    $overrides['backgroundImage'] = (string) ($existing['backgroundImage'] ?? $existing['image'] ?? '');
                    $overrides['image'] = (string) ($existing['image'] ?? $existing['backgroundImage'] ?? '');
                }

                $shapeImage = trim((string) ($data['secondary_image'] ?? ''));
                if ($shapeImage !== '') {
                    $overrides['shapeImage'] = $shapeImage;
                    $overrides['secondary_image'] = $shapeImage;
                } elseif (isset($existing['shapeImage']) || isset($existing['secondary_image'])) {
                    $overrides['shapeImage'] = (string) ($existing['shapeImage'] ?? $existing['secondary_image'] ?? '');
                    $overrides['secondary_image'] = (string) ($existing['secondary_image'] ?? $existing['shapeImage'] ?? '');
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistTrialCtaData($section, (array) $data['content']);
            } elseif ($sectionKey === 'device_logos') {
                $base = array_diff_key($existing, array_flip([
                    'logos',
                    'name',
                    'headline',
                    'title',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $json = trim((string) ($data['device_logos'] ?? ''));
                if ($json !== '') {
                    $decoded = json_decode($json, true);
                    if (is_array($decoded)) {
                        $logos = [];
                        foreach ($decoded as $logo) {
                            if (! is_array($logo)) {
                                continue;
                            }
                            $src = trim((string) ($logo['src'] ?? ''));
                            $alt = trim((string) ($logo['alt'] ?? ''));
                            if ($src !== '') {
                                $logos[] = [
                                    'src' => $src,
                                    'alt' => $alt !== '' ? $alt : 'Device logo',
                                ];
                            }
                        }
                        $overrides['logos'] = $logos;
                    }
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                if ($page->slug === 'welcome') {
                    $this->persistHomeDeviceLogosData($section, (array) $data['content']);
                }
            } elseif ($sectionKey === 'steps') {
                $base = array_diff_key($existing, array_flip([
                    'items',
                    'name',
                    'headline',
                    'title',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $json = trim((string) ($data['steps_items'] ?? ''));
                if ($json !== '') {
                    $decoded = json_decode($json, true);
                    if (is_array($decoded)) {
                        $items = [];
                        foreach ($decoded as $item) {
                            if (! is_array($item)) {
                                continue;
                            }

                            $title = trim((string) ($item['title'] ?? ''));
                            $description = trim((string) ($item['description'] ?? ''));
                            $image = trim((string) ($item['image'] ?? ''));

                            if ($title !== '' || $description !== '' || $image !== '') {
                                $items[] = [
                                    'image' => $image,
                                    'title' => $title,
                                    'description' => $description,
                                ];
                            }
                        }
                        $overrides['items'] = $items;
                    }
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                if ($page->slug === 'setup-guide') {
                    $this->persistSetupGuideSectionData($section, 'steps', (array) $data['content']);
                }
            } elseif ($sectionKey === 'android_section') {
                $base = array_diff_key($existing, array_flip([
                    'title',
                    'steps',
                    'downloadUrl',
                    'name',
                    'headline',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $title = trim((string) ($data['android_title'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                } elseif (isset($existing['title'])) {
                    $overrides['title'] = (string) $existing['title'];
                }

                $stepsJson = trim((string) ($data['android_steps'] ?? ''));
                if ($stepsJson !== '') {
                    $decoded = json_decode($stepsJson, true);
                    if (is_array($decoded)) {
                        $steps = [];
                        foreach ($decoded as $step) {
                            $stepText = trim((string) $step);
                            if ($stepText !== '') {
                                $steps[] = $stepText;
                            }
                        }
                        if ($steps !== []) {
                            $overrides['steps'] = $steps;
                        } elseif (isset($existing['steps']) && is_array($existing['steps'])) {
                            $overrides['steps'] = $existing['steps'];
                        }
                    }
                } elseif (isset($existing['steps']) && is_array($existing['steps'])) {
                    $overrides['steps'] = $existing['steps'];
                }

                $downloadUrl = trim((string) ($data['android_download_url'] ?? ''));
                $overrides['downloadUrl'] = $downloadUrl;

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                if ($page->slug === 'setup-guide') {
                    $this->persistSetupGuideSectionData($section, 'android_section', (array) $data['content']);
                }
            } elseif ($sectionKey === 'cta_banner' && $page->slug === 'setup-guide') {
                $base = array_diff_key($existing, array_flip([
                    'name',
                    'headline',
                    'title',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'backgroundImage',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['title'] = $headline;
                } elseif (isset($existing['title'])) {
                    $overrides['title'] = (string) $existing['title'];
                }

                $description = trim((string) ($data['description'] ?? ''));
                if ($description !== '') {
                    $overrides['subtitle'] = $description;
                } elseif (isset($existing['subtitle'])) {
                    $overrides['subtitle'] = (string) $existing['subtitle'];
                }

                $buttonText = trim((string) ($data['button_text'] ?? ''));
                if ($buttonText !== '') {
                    $overrides['ctaText'] = $buttonText;
                    $overrides['linkText'] = $buttonText;
                } elseif (isset($existing['ctaText'])) {
                    $overrides['ctaText'] = (string) $existing['ctaText'];
                    $overrides['linkText'] = (string) $existing['ctaText'];
                }

                $buttonUrl = trim((string) ($data['button_url'] ?? ''));
                if ($buttonUrl !== '') {
                    $overrides['ctaUrl'] = $buttonUrl;
                    $overrides['linkUrl'] = $buttonUrl;
                } elseif (isset($existing['ctaUrl'])) {
                    $overrides['ctaUrl'] = (string) $existing['ctaUrl'];
                    $overrides['linkUrl'] = (string) $existing['ctaUrl'];
                }

                if (isset($existing['backgroundImage'])) {
                    $overrides['backgroundImage'] = (string) $existing['backgroundImage'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistSetupGuideSectionData($section, 'cta_banner', (array) $data['content']);
            } elseif ($sectionKey === 'contact_cards') {
                $base = array_diff_key($existing, array_flip(['cards']));
                $overrides = [];

                $json = trim((string) ($data['contact_cards'] ?? ''));
                if ($json !== '') {
                    $decoded = json_decode($json, true);
                    if (is_array($decoded)) {
                        $cards = [];
                        foreach ($decoded as $card) {
                            if (! is_array($card)) {
                                continue;
                            }

                            $type = trim((string) ($card['type'] ?? ''));
                            $title = trim((string) ($card['title'] ?? ''));
                            $linesRaw = $card['lines'] ?? [];
                            $lines = [];

                            if (is_array($linesRaw)) {
                                foreach ($linesRaw as $line) {
                                    $lineText = trim((string) $line);
                                    if ($lineText !== '') {
                                        $lines[] = $lineText;
                                    }
                                }
                            }

                            if (in_array($type, ['location', 'phone', 'mail'], true) && ($title !== '' || $lines !== [])) {
                                $cards[] = [
                                    'type' => $type,
                                    'title' => $title !== '' ? $title : ucfirst($type),
                                    'lines' => $lines,
                                ];
                            }
                        }
                        $overrides['cards'] = $cards;
                        $this->persistContactCards($section, $cards);
                    }
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
            } elseif ($sectionKey === 'map_embed') {
                $base = array_diff_key($existing, array_flip(['src']));
                $overrides = [];

                $src = trim((string) ($data['map_embed_src'] ?? $data['description'] ?? ''));
                if ($src !== '') {
                    $overrides['src'] = $src;
                }
                $this->persistContactMapEmbed($section, $src);

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
            } elseif ($sectionKey === 'intro' && $page->slug === 'setup-guide') {
                $base = array_diff_key($existing, array_flip([
                    'name',
                    'headline',
                    'title',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'paragraph1',
                    'paragraph2',
                    'heading',
                    'deviceImage',
                    'deviceImageAlt',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $heading = trim((string) ($data['name'] ?? ''));
                if ($heading !== '') {
                    $overrides['heading'] = $heading;
                } elseif (isset($existing['heading'])) {
                    $overrides['heading'] = (string) $existing['heading'];
                }

                $paragraph2 = trim((string) ($data['headline'] ?? ''));
                if ($paragraph2 !== '') {
                    $overrides['paragraph2'] = $paragraph2;
                } elseif (isset($existing['paragraph2'])) {
                    $overrides['paragraph2'] = (string) $existing['paragraph2'];
                }

                $paragraph1 = trim((string) ($data['description'] ?? ''));
                if ($paragraph1 !== '') {
                    $overrides['paragraph1'] = $paragraph1;
                } elseif (isset($existing['paragraph1'])) {
                    $overrides['paragraph1'] = (string) $existing['paragraph1'];
                }

                $deviceImage = trim((string) ($data['image'] ?? ''));
                if ($deviceImage !== '') {
                    $overrides['deviceImage'] = $deviceImage;
                } elseif (isset($existing['deviceImage'])) {
                    $overrides['deviceImage'] = (string) $existing['deviceImage'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistSetupGuideSectionData($section, 'intro', (array) $data['content']);
            } elseif ($sectionKey === 'contact_intro' || $sectionKey === 'form_intro') {
                $base = array_diff_key($existing, array_flip([
                    'name', 'label', 'headline', 'title', 'body', 'subtitle', 'description',
                ]));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                } elseif (isset($existing['label'])) {
                    $overrides['label'] = (string) $existing['label'];
                    $overrides['name'] = (string) $existing['label'];
                }

                $title = trim((string) ($data['headline'] ?? ''));
                if ($title !== '') {
                    $overrides['title'] = $title;
                    $overrides['headline'] = $title;
                } elseif (isset($existing['title'])) {
                    $overrides['title'] = (string) $existing['title'];
                    $overrides['headline'] = (string) $existing['title'];
                }

                $description = trim((string) ($data['description'] ?? ''));
                if ($description !== '') {
                    $overrides['description'] = $description;
                    $overrides['body'] = $description;
                    $overrides['subtitle'] = $description;
                } elseif (isset($existing['description'])) {
                    $overrides['description'] = (string) $existing['description'];
                    $overrides['body'] = (string) $existing['description'];
                    $overrides['subtitle'] = (string) $existing['description'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistContactBlockData($section, (array) $data['content']);
            } elseif ($sectionKey === 'search' && $page->slug === 'channel-list') {
                $base = array_diff_key($existing, array_flip(['placeholder']));
                $overrides = [];

                $placeholder = trim((string) ($data['description'] ?? ($data['headline'] ?? '')));
                if ($placeholder !== '') {
                    $overrides['placeholder'] = $placeholder;
                } elseif (isset($existing['placeholder'])) {
                    $overrides['placeholder'] = (string) $existing['placeholder'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistChannelListSearchData($section, (array) $data['content']);
            } elseif ($sectionKey === 'hero_marquee_images') {
                $json = trim((string) (
                    $request->input('hero_marquee_images')
                    ?? $request->input('data.hero_marquee_images')
                    ?? ($data['hero_marquee_images'] ?? '')
                ));
                $rows = $this->heroMarqueeRowsFromJson($json);
                $this->persistHeroMarqueeRows($section, $rows);

                $base = array_diff_key($existing, array_flip([
                    'row1',
                    'row2',
                    'row3',
                    'row2_left',
                    'row2_center',
                    'row2_right',
                    'image',
                ]));

                $data = [
                    'content' => $base,
                    'order' => $data['order'] ?? $section->order,
                ];
            } elseif ($sectionKey === 'hero' && $page->slug === 'setup-guide') {
                $base = array_diff_key($existing, array_flip([
                    'name',
                    'headline',
                    'title',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'paragraph1',
                    'deviceImage',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ]));
                $overrides = [];

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['title'] = $headline;
                } elseif (isset($existing['title'])) {
                    $overrides['title'] = (string) $existing['title'];
                }

                $paragraph1 = trim((string) ($data['description'] ?? ''));
                if ($paragraph1 !== '') {
                    $overrides['paragraph1'] = $paragraph1;
                } elseif (isset($existing['paragraph1'])) {
                    $overrides['paragraph1'] = (string) $existing['paragraph1'];
                }

                $deviceImage = trim((string) ($data['image'] ?? ''));
                if ($deviceImage !== '') {
                    $overrides['deviceImage'] = $deviceImage;
                } elseif (isset($existing['deviceImage'])) {
                    $overrides['deviceImage'] = (string) $existing['deviceImage'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistSetupGuideSectionData($section, 'hero', (array) $data['content']);
            } elseif ($sectionKey === 'hero') {
                $base = array_diff_key($existing, array_flip([
                    'name', 'headline', 'title', 'image', 'body', 'subtitle', 'description',
                    'ctaText', 'linkText', 'ctaUrl', 'linkUrl',
                ]));
                $overrides = [];

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['headline'] = $headline;
                    $overrides['title'] = $headline;
                } elseif (isset($existing['headline']) || isset($existing['title'])) {
                    $existingHeadline = (string) ($existing['headline'] ?? $existing['title'] ?? '');
                    if ($existingHeadline !== '') {
                        $overrides['headline'] = $existingHeadline;
                        $overrides['title'] = $existingHeadline;
                    }
                }

                $description = trim((string) ($data['description'] ?? ''));
                if ($description !== '') {
                    $overrides['subtitle'] = $description;
                } elseif (isset($existing['subtitle'])) {
                    $overrides['subtitle'] = (string) $existing['subtitle'];
                } elseif (isset($existing['body'])) {
                    $overrides['subtitle'] = (string) $existing['body'];
                }

                $image = trim((string) ($data['image'] ?? ''));
                if ($image !== '') {
                    $overrides['image'] = $image;
                } elseif ($page->slug !== 'welcome' && isset($existing['image'])) {
                    $overrides['image'] = (string) $existing['image'];
                }

                $buttonText = trim((string) ($data['button_text'] ?? ''));
                if ($buttonText !== '') {
                    $overrides['ctaText'] = $buttonText;
                    $overrides['linkText'] = $buttonText;
                } elseif (isset($existing['ctaText'])) {
                    $overrides['ctaText'] = (string) $existing['ctaText'];
                    $overrides['linkText'] = (string) $existing['ctaText'];
                }

                $buttonUrl = trim((string) ($data['button_url'] ?? ''));
                if ($buttonUrl !== '') {
                    $overrides['ctaUrl'] = $buttonUrl;
                    $overrides['linkUrl'] = $buttonUrl;
                } elseif (isset($existing['ctaUrl'])) {
                    $overrides['ctaUrl'] = (string) $existing['ctaUrl'];
                    $overrides['linkUrl'] = (string) $existing['ctaUrl'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                if ($page->slug === 'welcome') {
                    unset($data['content']['image']);
                    $this->persistHomeHeroData($section, (array) $data['content']);
                } elseif ($page->slug !== 'setup-guide') {
                    $this->persistHeroBannerData($section, (array) $data['content']);
                }
            } elseif ($sectionKey === 'who_we_are') {
                $knownKeys = [
                    'label',
                    'name',
                    'headline',
                    'title',
                    'image',
                    'image1',
                    'image2',
                    'image3',
                    'list',
                    'body',
                    'subtitle',
                    'description',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ];
                $base = array_diff_key($existing, array_flip($knownKeys));
                $overrides = [];

                $label = trim((string) ($data['name'] ?? ''));
                if ($label !== '') {
                    $overrides['label'] = $label;
                    $overrides['name'] = $label;
                } elseif (isset($existing['label']) || isset($existing['name'])) {
                    $existingLabel = (string) ($existing['label'] ?? $existing['name'] ?? '');
                    if ($existingLabel !== '') {
                        $overrides['label'] = $existingLabel;
                        $overrides['name'] = $existingLabel;
                    }
                }

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['headline'] = $headline;
                    $overrides['title'] = $headline;
                } elseif (isset($existing['title']) || isset($existing['headline'])) {
                    $existingHeadline = (string) ($existing['title'] ?? $existing['headline'] ?? '');
                    if ($existingHeadline !== '') {
                        $overrides['headline'] = $existingHeadline;
                        $overrides['title'] = $existingHeadline;
                    }
                }

                $description = trim((string) ($data['description'] ?? ''));
                if ($description !== '') {
                    $overrides['body'] = $description;
                } elseif (isset($existing['body'])) {
                    $overrides['body'] = (string) $existing['body'];
                }

                $whoWeAreListText = trim((string) ($data['who_we_are_list'] ?? ''));
                if ($whoWeAreListText !== '') {
                    $overrides['list'] = array_values(array_filter(array_map(
                        fn ($line) => trim((string) $line),
                        preg_split('/\r\n|\r|\n/', $whoWeAreListText) ?: []
                    )));
                } elseif (isset($existing['list']) && is_array($existing['list'])) {
                    $overrides['list'] = array_values(array_filter(array_map(
                        fn ($line) => trim((string) $line),
                        $existing['list']
                    )));
                }

                $image = trim((string) ($data['image'] ?? ''));
                if ($page->slug === 'welcome') {
                    if ($image !== '') {
                        $overrides['image2'] = $image;
                    } elseif (isset($existing['image2'])) {
                        $overrides['image2'] = (string) $existing['image2'];
                    }
                } else {
                    if ($image !== '') {
                        $overrides['image1'] = $image;
                    } elseif (isset($existing['image1'])) {
                        $overrides['image1'] = (string) $existing['image1'];
                    } elseif (isset($existing['image'])) {
                        $overrides['image1'] = (string) $existing['image'];
                    }

                    $middleImage = trim((string) ($data['who_we_are_image2'] ?? ''));
                    if ($middleImage !== '') {
                        $overrides['image2'] = $middleImage;
                    } elseif (isset($existing['image2'])) {
                        $overrides['image2'] = (string) $existing['image2'];
                    }
                }

                $secondaryImage = trim((string) ($data['secondary_image'] ?? ''));
                if ($secondaryImage !== '') {
                    $overrides['image3'] = $secondaryImage;
                } elseif (isset($existing['image3'])) {
                    $overrides['image3'] = (string) $existing['image3'];
                }

                $buttonText = trim((string) ($data['button_text'] ?? ''));
                if ($buttonText !== '') {
                    $overrides['ctaText'] = $buttonText;
                    $overrides['linkText'] = $buttonText;
                } elseif (isset($existing['ctaText'])) {
                    $overrides['ctaText'] = (string) $existing['ctaText'];
                    $overrides['linkText'] = (string) $existing['ctaText'];
                }

                $buttonUrl = trim((string) ($data['button_url'] ?? ''));
                if ($buttonUrl !== '') {
                    $overrides['ctaUrl'] = $buttonUrl;
                    $overrides['linkUrl'] = $buttonUrl;
                } elseif (isset($existing['ctaUrl'])) {
                    $overrides['ctaUrl'] = (string) $existing['ctaUrl'];
                    $overrides['linkUrl'] = (string) $existing['ctaUrl'];
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
                $this->persistWhoWeAreData($section, $page->slug, (array) $data['content']);
            } elseif ($sectionKey === 'header' && $page->slug === 'channel-list') {
                $base = array_diff_key($existing, array_flip([
                    'sidebarTopTitle',
                    'mainTitle',
                    'titleLine1',
                    'titleLine2',
                    'titleLine3',
                    'subtitle',
                    'headline',
                    'title',
                    'description',
                    'body',
                ]));
                $overrides = [];

                $name = trim((string) ($data['name'] ?? ''));
                if ($name !== '') {
                    $overrides['sidebarTopTitle'] = $name;
                }

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['mainTitle'] = $headline;
                    $overrides['titleLine1'] = $headline;
                    $overrides['titleLine2'] = '';
                    $overrides['titleLine3'] = '';
                }

                $description = trim((string) ($data['description'] ?? ''));
                if ($description !== '') {
                    $overrides['subtitle'] = $description;
                }

                $this->persistChannelListHeaderSettings($section, [
                    'main_title' => $overrides['mainTitle'] ?? ($existing['mainTitle'] ?? ''),
                    'subtitle' => $overrides['subtitle'] ?? ($existing['subtitle'] ?? ''),
                ]);

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
            } elseif ($sectionKey === 'sidebar' && $page->slug === 'channel-list') {
                $base = array_diff_key($existing, array_flip(['channels', 'categories']));
                $overrides = [];

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['brandSubtitle'] = $headline;
                }

                $this->persistChannelListSidebarSettings($section, [
                    'brand_subtitle' => $overrides['brandSubtitle'] ?? ($existing['brandSubtitle'] ?? ''),
                    'browse_label' => $existing['browseLabel'] ?? '',
                    'categories_label' => $existing['categoriesLabel'] ?? '',
                ]);

                // Save sidebar menus (categories) to database (read from request so we always have the latest payload)
                $sidebarCategoriesPayload = $data['sidebar_categories'] ?? $request->input('sidebar_categories') ?? $request->input('data.sidebar_categories') ?? '';
                $catsJson = is_string($sidebarCategoriesPayload) ? trim($sidebarCategoriesPayload) : '';
                if ($catsJson !== '') {
                    $decoded = json_decode($catsJson, true);
                    if (is_array($decoded)) {
                        SidebarMenu::where('page_section_id', $section->id)->delete();
                        foreach ($decoded as $index => $cat) {
                            if (is_array($cat)) {
                                $id = isset($cat['id']) ? trim((string) $cat['id']) : '';
                                $label = isset($cat['label']) ? trim((string) $cat['label']) : '';
                                if ($id === '' && $label !== '') {
                                    $id = Str::slug($label, '_');
                                }
                                if ($id !== '' || $label !== '') {
                                    if ($id === '') {
                                        $id = 'menu_'.$index;
                                    }
                                    if ($label === '') {
                                        $label = $id;
                                    }
                                    SidebarMenu::create([
                                        'page_section_id' => $section->id,
                                        'menu_id' => $id,
                                        'label' => $label,
                                        'sort_order' => $index,
                                    ]);
                                }
                            }
                        }
                    }
                }

                // Save channels to database (read from request so we get the latest payload from Inertia)
                $channelItemsPayload = $data['channel_items'] ?? $request->input('channel_items') ?? $request->input('data.channel_items') ?? '';
                $channelJson = is_string($channelItemsPayload) ? trim($channelItemsPayload) : '';
                if ($channelJson !== '') {
                    $decoded = json_decode($channelJson, true);
                    if (is_array($decoded)) {
                        $menus = SidebarMenu::where('page_section_id', $section->id)->get()->keyBy('menu_id');
                        Channel::where('page_section_id', $section->id)->delete();
                        foreach ($decoded as $index => $item) {
                            if (is_array($item)) {
                                $name = isset($item['name']) ? trim((string) $item['name']) : '';
                                $imageRaw = isset($item['image']) ? trim((string) $item['image']) : '';
                                $image = ($imageRaw !== '' && strtolower($imageRaw) !== 'null') ? $imageRaw : null;
                                $popular = filter_var($item['popular'] ?? false, FILTER_VALIDATE_BOOLEAN);
                                $hd = filter_var($item['hd'] ?? false, FILTER_VALIDATE_BOOLEAN);
                                $news = filter_var($item['news'] ?? false, FILTER_VALIDATE_BOOLEAN);
                                $category = isset($item['category']) ? trim((string) $item['category']) : 'tamil';
                                if ($category === '') {
                                    $category = 'tamil';
                                }
                                $menu = $menus->get($category) ?? $menus->first();
                                if ($menu && ($name !== '' || $image !== null)) {
                                    Channel::create([
                                        'page_section_id' => $section->id,
                                        'sidebar_menu_id' => $menu->id,
                                        'name' => $name !== '' ? $name : 'Channel',
                                        'image' => $image,
                                        'is_popular' => $popular,
                                        'is_hd' => $hd,
                                        'is_news' => $news,
                                        'sort_order' => $index,
                                    ]);
                                }
                            }
                        }
                    }
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
            } else {
                $knownKeys = [
                    'name',
                    'headline',
                    'title',
                    'image',
                    'body',
                    'subtitle',
                    'description',
                    'ctaText',
                    'linkText',
                    'ctaUrl',
                    'linkUrl',
                ];

                // Keep everything we don't explicitly manage
                $base = array_diff_key($existing, array_flip($knownKeys));

                $overrides = [];

                $name = trim((string) ($data['name'] ?? ''));
                if ($name !== '') {
                    $overrides['name'] = $name;
                }

                $headline = trim((string) ($data['headline'] ?? ''));
                if ($headline !== '') {
                    $overrides['headline'] = $headline;
                    $overrides['title'] = $headline;
                }

                $description = trim((string) ($data['description'] ?? ''));
                if ($description !== '') {
                    if (array_key_exists('body', $existing)) {
                        $overrides['body'] = $description;
                    } elseif (array_key_exists('subtitle', $existing)) {
                        $overrides['subtitle'] = $description;
                    } else {
                        $overrides['body'] = $description;
                    }
                }

                $image = trim((string) ($data['image'] ?? ''));
                if ($image !== '') {
                    $overrides['image'] = $image;
                }

                $buttonText = trim((string) ($data['button_text'] ?? ''));
                if ($buttonText !== '') {
                    $overrides['ctaText'] = $buttonText;
                    $overrides['linkText'] = $buttonText;
                }

                $buttonUrl = trim((string) ($data['button_url'] ?? ''));
                if ($buttonUrl !== '') {
                    $overrides['ctaUrl'] = $buttonUrl;
                    $overrides['linkUrl'] = $buttonUrl;
                }

                $data = [
                    'content' => array_merge($base, $overrides),
                    'order' => $data['order'] ?? $section->order,
                ];
            }
        }

        $newContent = (array) ($data['content'] ?? []);
        $newOrder = (int) ($data['order'] ?? $section->order ?? 0);

        // Keep legacy row for relation compatibility, but persist content in normalized tables.
        $section->update([
            'order' => $newOrder,
        ]);

        $this->syncGenericSectionContent($page->id, $section->key, $newContent, $newOrder);

        return back()->with('success', 'Section updated.');
    }

    protected function syncGenericSectionContent(int $pageId, string $sectionKey, array $contentArray, int $order): void
    {
        $section = Section::updateOrCreate(
            [
                'page_id' => $pageId,
                'key' => $sectionKey,
            ],
            [
                'order' => $order,
            ]
        );

        // Delete old contents for this section to avoid stale keys
        SectionContent::where('section_id', $section->id)->delete();

        foreach ($contentArray as $name => $value) {
            // Flatten only first-level keys; complex values are stored as JSON
            $isScalar = is_scalar($value) || $value === null;
            SectionContent::updateOrCreate([
                'section_id' => $section->id,
                'name' => (string) $name,
            ], [
                'value' => $isScalar ? (string) ($value ?? '') : json_encode($value),
                'type' => $isScalar ? 'string' : 'json',
            ]);
        }
    }

    public function uploadHeroMarqueeImage(Request $request, Page $page, PageSection $section): \Illuminate\Http\JsonResponse
    {
        $this->ensureHeroMarqueeSection($page, $section);

        $validated = $request->validate([
            'row' => 'required|in:row1,row2,row3',
            'index' => 'required|integer|min:0|max:2',
        ]);

        $image = $request->file('image');
        $validationError = $this->validateUploadedImage($image);
        if ($validationError !== null) {
            return response()->json(['message' => $validationError], 422);
        }

        try {
            $path = $this->storePublicImage($image);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Image upload failed while saving file.',
            ], 422);
        }
        $content = $this->getHeroMarqueeRows($section);
        $row = $validated['row'];
        $index = (int) $validated['index'];
        $content[$row][$index] = $path;

        $this->persistHeroMarqueeRows($section, $content);

        return response()->json([
            'path' => $path,
            'rows' => [
                'row1' => $content['row1'],
                'row2' => $content['row2'],
                'row3' => $content['row3'],
            ],
        ]);
    }

    public function removeHeroMarqueeImage(Request $request, Page $page, PageSection $section): \Illuminate\Http\JsonResponse
    {
        $this->ensureHeroMarqueeSection($page, $section);

        $validated = $request->validate([
            'row' => 'required|in:row1,row2,row3',
            'index' => 'required|integer|min:0|max:2',
        ]);

        $content = $this->getHeroMarqueeRows($section);
        $row = $validated['row'];
        $index = (int) $validated['index'];
        $oldPath = $content[$row][$index] ?? '';
        $content[$row][$index] = '';

        $this->deleteLocalImage($oldPath);
        $this->persistHeroMarqueeRows($section, $content);

        return response()->json([
            'rows' => [
                'row1' => $content['row1'],
                'row2' => $content['row2'],
                'row3' => $content['row3'],
            ],
        ]);
    }

    public function uploadImage(Request $request): \Illuminate\Http\JsonResponse
    {
        $image = $request->file('image');
        $validationError = $this->validateUploadedImage($image);
        if ($validationError !== null) {
            return response()->json(['message' => $validationError], 422);
        }

        try {
            return response()->json(['path' => $this->storePublicImage($image)]);
        } catch (\Throwable $e) {
            return response()->json([
                'message' => 'Image upload failed while saving file.',
            ], 422);
        }
    }

    private function ensureHeroMarqueeSection(Page $page, PageSection $section): void
    {
        if ($section->page_id !== $page->id || $section->key !== 'hero_marquee_images') {
            abort(404);
        }
    }

    /** @param array<string, mixed> $existing */
    private function heroMarqueeRowsFromJson(string $json): array
    {
        $content = [
            'row1' => ['', '', ''],
            'row2' => ['', '', ''],
            'row3' => ['', '', ''],
        ];
        $decoded = json_decode($json, true);

        if (is_array($decoded)) {
            foreach (['row1', 'row2', 'row3'] as $rowKey) {
                $paths = [];
                if (isset($decoded[$rowKey]) && is_array($decoded[$rowKey])) {
                    foreach (array_slice($decoded[$rowKey], 0, 3) as $path) {
                        $paths[] = trim((string) $path);
                    }
                }
                while (count($paths) < 3) {
                    $paths[] = '';
                }
                $content[$rowKey] = $paths;
            }
        }

        unset($content['image'], $content['row2_left'], $content['row2_center'], $content['row2_right']);

        return $content;
    }

    /** @param array<string, mixed> $raw */
    private function normalizeHeroMarqueeContent(array $raw): array
    {
        if (isset($raw['row1']) || isset($raw['row2']) || isset($raw['row3'])) {
            $rows = [
                'row1' => $this->padImageRow(is_array($raw['row1'] ?? null) ? $raw['row1'] : []),
                'row2' => $this->padImageRow(is_array($raw['row2'] ?? null) ? $raw['row2'] : []),
                'row3' => $this->padImageRow(is_array($raw['row3'] ?? null) ? $raw['row3'] : []),
            ];
        } else {
            $rows = [
                'row1' => $this->padImageRow(isset($raw['row1'][0]) ? [(string) $raw['row1'][0]] : []),
                'row2' => $this->padImageRow([
                    (string) ($raw['row2_left'] ?? ''),
                    (string) ($raw['row2_center'] ?? ''),
                    (string) ($raw['row2_right'] ?? ''),
                ]),
                'row3' => $this->padImageRow(isset($raw['row3'][0]) ? [(string) $raw['row3'][0]] : []),
            ];
        }

        return $rows;
    }

    /** @param array<int, string> $paths */
    private function padImageRow(array $paths): array
    {
        $list = array_values(array_map(fn ($p) => trim((string) $p), $paths));
        while (count($list) < 3) {
            $list[] = '';
        }

        return array_slice($list, 0, 3);
    }

    private function getHeroMarqueeRows(PageSection $section): array
    {
        $rows = $section->getHeroMarqueeRows();

        // Fallback for older records before migration/backfill.
        if (trim(implode('', array_merge($rows['row1'], $rows['row2'], $rows['row3']))) === '') {
            return $this->normalizeHeroMarqueeContent((array) ($section->content ?? []));
        }

        return $rows;
    }

    /** @param array<string, array<int, string>> $content */
    private function persistHeroMarqueeRows(PageSection $section, array $content): void
    {
        unset($content['image'], $content['row2_left'], $content['row2_center'], $content['row2_right']);

        foreach (['row1', 'row2', 'row3'] as $rowKey) {
            foreach ([0, 1, 2] as $slotIndex) {
                HeroMarqueeImage::updateOrCreate(
                    [
                        'page_section_id' => $section->id,
                        'row_key' => $rowKey,
                        'slot_index' => $slotIndex,
                    ],
                    [
                        'image_path' => $content[$rowKey][$slotIndex] ?? null,
                    ]
                );
            }
        }

        $section->loadMissing('page');
        if ($section->page) {
            $genericSection = Section::firstOrCreate(
                [
                    'page_id' => $section->page->id,
                    'key' => $section->key,
                ],
                [
                    'order' => $section->order ?? 0,
                ]
            );
            $genericSection->loadMissing('contents');
            $existing = $genericSection->toContentArray();
            $merged = array_merge($existing, [
                'row1' => $content['row1'] ?? ['', '', ''],
                'row2' => $content['row2'] ?? ['', '', ''],
                'row3' => $content['row3'] ?? ['', '', ''],
            ]);

            $this->syncGenericSectionContent(
                (int) $section->page->id,
                (string) $section->key,
                $merged,
                (int) ($section->order ?? 0)
            );
        }
    }

    /**
     * @return array<int, array{type:string,title:string,lines:array<int,string>}>
     */
    private function getContactCards(PageSection $section): array
    {
        $cards = $section->relationLoaded('contactCards')
            ? $section->contactCards
            : $section->contactCards()->with('lines')->get();

        if ($cards->isEmpty()) {
            $legacy = (array) ($section->content ?? []);
            $legacyCards = $legacy['cards'] ?? [];
            return is_array($legacyCards) ? $legacyCards : [];
        }

        return $cards->map(function ($card) {
            $lines = $card->relationLoaded('lines')
                ? $card->lines
                : $card->lines()->orderBy('sort_order')->get();

            return [
                'type' => (string) $card->card_type,
                'title' => (string) ($card->title ?? ''),
                'lines' => $lines->map(fn ($line) => (string) $line->line_text)->toArray(),
            ];
        })->toArray();
    }

    private function getContactMapEmbedSrc(PageSection $section): string
    {
        $map = $section->relationLoaded('contactMapEmbed')
            ? $section->contactMapEmbed
            : $section->contactMapEmbed()->first();

        if ($map && trim((string) $map->embed_src) !== '') {
            return (string) $map->embed_src;
        }

        return (string) (($section->content ?? [])['src'] ?? '');
    }

    /**
     * @param array<int, array{type?:string,title?:string,lines?:array<int,string>}> $cards
     */
    private function persistContactCards(PageSection $section, array $cards): void
    {
        ContactCard::where('page_section_id', $section->id)->delete();

        foreach ($cards as $cardIndex => $card) {
            $cardType = trim((string) ($card['type'] ?? 'location'));
            $title = trim((string) ($card['title'] ?? ''));

            $savedCard = ContactCard::create([
                'page_section_id' => $section->id,
                'card_type' => $cardType !== '' ? $cardType : 'location',
                'title' => $title,
                'sort_order' => $cardIndex,
            ]);

            $lines = is_array($card['lines'] ?? null) ? $card['lines'] : [];
            foreach ($lines as $lineIndex => $line) {
                $lineText = trim((string) $line);
                if ($lineText === '') {
                    continue;
                }

                ContactCardLine::create([
                    'contact_card_id' => $savedCard->id,
                    'line_text' => $lineText,
                    'sort_order' => $lineIndex,
                ]);
            }
        }
    }

    private function persistContactMapEmbed(PageSection $section, string $src): void
    {
        ContactMapEmbed::updateOrCreate(
            ['page_section_id' => $section->id],
            ['embed_src' => trim($src) !== '' ? trim($src) : null]
        );
    }

    private function persistContactBlockData(PageSection $section, array $content): void
    {
        ContactBlockSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'body_text' => trim((string) ($content['description'] ?? ($content['body'] ?? ($content['subtitle'] ?? '')))) ?: null,
            ]
        );
    }

    private function persistChannelListSearchData(PageSection $section, array $content): void
    {
        ChannelListSearchSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'placeholder' => trim((string) ($content['placeholder'] ?? '')) ?: null,
            ]
        );
    }

    /**
     * @param array{main_title?:string,subtitle?:string} $payload
     */
    private function persistChannelListHeaderSettings(PageSection $section, array $payload): void
    {
        ChannelListHeaderSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'main_title' => trim((string) ($payload['main_title'] ?? '')) ?: null,
                'subtitle' => trim((string) ($payload['subtitle'] ?? '')) ?: null,
            ]
        );
    }

    /**
     * @param array{brand_subtitle?:string,browse_label?:string,categories_label?:string} $payload
     */
    private function persistChannelListSidebarSettings(PageSection $section, array $payload): void
    {
        ChannelListSidebarSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'brand_subtitle' => trim((string) ($payload['brand_subtitle'] ?? '')) ?: null,
                'browse_label' => trim((string) ($payload['browse_label'] ?? '')) ?: null,
                'categories_label' => trim((string) ($payload['categories_label'] ?? '')) ?: null,
            ]
        );
    }

    private function persistServicesIntroData(PageSection $section, array $content): void
    {
        $setting = ServicesIntroSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? '')) ?: null,
                'title' => trim((string) ($content['title'] ?? '')) ?: null,
            ]
        );

        $setting->update([
            'label' => trim((string) ($content['label'] ?? '')) ?: null,
            'title' => trim((string) ($content['title'] ?? '')) ?: null,
        ]);

        ServicesIntroCard::where('services_intro_setting_id', $setting->id)->delete();
        $cards = is_array($content['cards'] ?? null) ? $content['cards'] : [];
        foreach ($cards as $index => $card) {
            if (! is_array($card)) {
                continue;
            }
            ServicesIntroCard::create([
                'services_intro_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'icon' => trim((string) ($card['icon'] ?? 'live_tv')) ?: 'live_tv',
                'title' => trim((string) ($card['title'] ?? '')) ?: null,
                'description' => trim((string) ($card['description'] ?? '')) ?: null,
                'read_more_text' => trim((string) ($card['readMoreText'] ?? 'Read More')) ?: 'Read More',
                'read_more_url' => trim((string) ($card['link'] ?? '/about-us')) ?: '/about-us',
            ]);
        }
    }

    private function persistCoverageData(PageSection $section, array $content): void
    {
        $setting = CoverageSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? '')) ?: null,
                'title' => trim((string) ($content['title'] ?? '')) ?: null,
            ]
        );

        $setting->update([
            'label' => trim((string) ($content['label'] ?? '')) ?: null,
            'title' => trim((string) ($content['title'] ?? '')) ?: null,
        ]);

        CoverageCard::where('coverage_setting_id', $setting->id)->delete();
        $cards = is_array($content['cards'] ?? null) ? $content['cards'] : [];
        foreach ($cards as $index => $card) {
            if (! is_array($card)) {
                continue;
            }
            CoverageCard::create([
                'coverage_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'image_path' => trim((string) ($card['image'] ?? '')) ?: null,
                'title' => trim((string) ($card['title'] ?? '')) ?: null,
                'link_url' => trim((string) ($card['link'] ?? '#')) ?: '#',
            ]);
        }
    }

    private function persistPricingPlansData(PageSection $section, array $content): void
    {
        $setting = PricingPlanSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? '')) ?: null,
                'title' => trim((string) ($content['title'] ?? '')) ?: null,
            ]
        );

        $setting->update([
            'label' => trim((string) ($content['label'] ?? '')) ?: null,
            'title' => trim((string) ($content['title'] ?? '')) ?: null,
        ]);

        PricingPlanCard::where('pricing_plan_setting_id', $setting->id)->delete();
        $cards = is_array($content['cards'] ?? null) ? $content['cards'] : [];
        foreach ($cards as $index => $card) {
            if (! is_array($card)) {
                continue;
            }
            $features = is_array($card['features'] ?? null)
                ? collect($card['features'])
                    ->map(fn ($line) => trim((string) $line))
                    ->filter(fn ($line) => $line !== '')
                    ->values()
                    ->toArray()
                : [];

            PricingPlanCard::create([
                'pricing_plan_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'badge' => trim((string) ($card['badge'] ?? 'Any Device')) ?: 'Any Device',
                'plan_title' => trim((string) ($card['planTitle'] ?? '')) ?: null,
                'plan_subtitle' => trim((string) ($card['planSubtitle'] ?? '')) ?: null,
                'top_image_path' => trim((string) ($card['deviceImage'] ?? '')) ?: null,
                'background_image_path' => trim((string) ($card['backgroundImage'] ?? '')) ?: null,
                'features' => $features !== [] ? $features : null,
                'button_text' => trim((string) ($card['buttonText'] ?? 'Contact Us')) ?: 'Contact Us',
                'button_url' => trim((string) ($card['buttonUrl'] ?? '/contact')) ?: '/contact',
            ]);
        }
    }

    private function persistBenefitsData(PageSection $section, array $content): void
    {
        $setting = BenefitSectionSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
                'badge_label' => trim((string) ($content['badgeLabel'] ?? '')) ?: null,
                'badge_value' => trim((string) ($content['badgeValue'] ?? '')) ?: null,
            ]
        );

        BenefitSectionItem::where('benefit_section_setting_id', $setting->id)->delete();
        $items = is_array($content['items'] ?? null) ? $content['items'] : [];
        foreach ($items as $index => $item) {
            if (! is_array($item)) {
                continue;
            }
            $title = trim((string) ($item['title'] ?? ''));
            $desc = trim((string) ($item['desc'] ?? ''));
            if ($title === '' && $desc === '') {
                continue;
            }

            BenefitSectionItem::create([
                'benefit_section_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'icon' => trim((string) ($item['icon'] ?? 'satellite')) ?: 'satellite',
                'title' => $title !== '' ? $title : null,
                'description' => $desc !== '' ? $desc : null,
            ]);
        }
    }

    private function persistBenefitsStatsData(PageSection $section, array $content): void
    {
        $setting = BenefitsStatsSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            []
        );

        BenefitsStatsItem::where('benefits_stats_setting_id', $setting->id)->delete();
        $stats = is_array($content['stats'] ?? null) ? $content['stats'] : [];
        foreach ($stats as $index => $item) {
            if (! is_array($item)) {
                continue;
            }
            $label = trim((string) ($item['label'] ?? ''));
            $displayValue = trim((string) ($item['displayValue'] ?? ($item['display_value'] ?? '')));
            $targetRaw = $item['target'] ?? 0;
            $target = is_numeric($targetRaw) ? (float) $targetRaw : 0;
            if ($label === '' && $displayValue === '' && $target === 0.0) {
                continue;
            }

            BenefitsStatsItem::create([
                'benefits_stats_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'target_value' => $target,
                'display_value' => $displayValue !== '' ? $displayValue : null,
                'label' => $label !== '' ? $label : null,
            ]);
        }
    }

    private function persistOurContentData(PageSection $section, array $content): void
    {
        $setting = OurContentSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'body_text' => trim((string) ($content['body'] ?? ($content['description'] ?? ''))) ?: null,
                'secondary_text' => trim((string) ($content['paragraph2'] ?? ($content['subtitle'] ?? ''))) ?: null,
                'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
                'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
            ]
        );

        $setting->update([
            'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
            'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
            'body_text' => trim((string) ($content['body'] ?? ($content['description'] ?? ''))) ?: null,
            'secondary_text' => trim((string) ($content['paragraph2'] ?? ($content['subtitle'] ?? ''))) ?: null,
            'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
            'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
            'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
        ]);

        OurContentListItem::where('our_content_setting_id', $setting->id)->delete();
        $items = is_array($content['list'] ?? null) ? $content['list'] : [];
        foreach ($items as $index => $line) {
            $text = trim((string) $line);
            if ($text === '') {
                continue;
            }
            OurContentListItem::create([
                'our_content_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'text' => $text,
            ]);
        }
    }

    private function persistPoweringDailyLifeData(PageSection $section, array $content): void
    {
        $setting = PoweringDailyLifeSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
                'price_label' => trim((string) ($content['priceLabel'] ?? '')) ?: null,
                'price_sub_label' => trim((string) ($content['priceSubLabel'] ?? '')) ?: null,
                'price_amount' => trim((string) ($content['priceAmount'] ?? '')) ?: null,
                'heading' => trim((string) ($content['heading'] ?? '')) ?: null,
                'body_text' => trim((string) ($content['body'] ?? ($content['description'] ?? ''))) ?: null,
                'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
            ]
        );

        PoweringDailyLifeItem::where('powering_daily_life_setting_id', $setting->id)->delete();

        $features = is_array($content['list'] ?? null) ? $content['list'] : [];
        foreach ($features as $index => $line) {
            $text = trim((string) $line);
            if ($text === '') {
                continue;
            }
            PoweringDailyLifeItem::create([
                'powering_daily_life_setting_id' => $setting->id,
                'item_type' => 'feature',
                'sort_order' => (int) $index,
                'text' => $text,
            ]);
        }

        $sidebar = is_array($content['sidebarItems'] ?? null) ? $content['sidebarItems'] : [];
        foreach ($sidebar as $index => $line) {
            $text = trim((string) $line);
            if ($text === '') {
                continue;
            }
            PoweringDailyLifeItem::create([
                'powering_daily_life_setting_id' => $setting->id,
                'item_type' => 'sidebar',
                'sort_order' => (int) $index,
                'text' => $text,
            ]);
        }
    }

    private function persistMissionVisionData(PageSection $section, array $content): void
    {
        $mv = MissionVision::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'mission_label' => trim((string) ($content['missionLabel'] ?? '')) ?: null,
                'mission_title' => trim((string) ($content['missionTitle'] ?? '')) ?: null,
                'mission_image' => trim((string) ($content['missionImage'] ?? '')) ?: null,
                'vision_label' => trim((string) ($content['visionLabel'] ?? '')) ?: null,
                'vision_title' => trim((string) ($content['visionTitle'] ?? '')) ?: null,
                'vision_image' => trim((string) ($content['visionImage'] ?? '')) ?: null,
                'button_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'button_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
            ]
        );

        MissionVisionItem::where('mission_vision_id', $mv->id)->delete();

        $missionList = is_array($content['missionList'] ?? null) ? $content['missionList'] : [];
        foreach ($missionList as $index => $line) {
            $text = trim((string) $line);
            if ($text === '') {
                continue;
            }
            MissionVisionItem::create([
                'mission_vision_id' => $mv->id,
                'item_type' => 'mission',
                'sort_order' => (int) $index,
                'text' => $text,
            ]);
        }

        $visionList = is_array($content['visionList'] ?? null) ? $content['visionList'] : [];
        foreach ($visionList as $index => $item) {
            if (! is_array($item)) {
                continue;
            }
            $title = trim((string) ($item['title'] ?? ''));
            $desc = trim((string) ($item['desc'] ?? ($item['description'] ?? '')));
            if ($title === '' && $desc === '') {
                continue;
            }
            MissionVisionItem::create([
                'mission_vision_id' => $mv->id,
                'item_type' => 'vision',
                'sort_order' => (int) $index,
                'title' => $title ?: null,
                'description' => $desc ?: null,
            ]);
        }
    }

    private function persistBrandCarouselData(PageSection $section, array $content): void
    {
        BrandCarouselLogo::where('page_section_id', $section->id)->delete();

        $images = is_array($content['images'] ?? null) ? $content['images'] : [];
        foreach ($images as $index => $image) {
            $path = trim((string) $image);
            if ($path === '') {
                continue;
            }
            BrandCarouselLogo::create([
                'page_section_id' => $section->id,
                'sort_order' => (int) $index,
                'image_path' => $path,
            ]);
        }
    }

    private function persistEnjoyData(PageSection $section, array $content): void
    {
        $setting = EnjoySectionSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'subtitle' => trim((string) ($content['subtitle'] ?? ($content['description'] ?? ''))) ?: null,
                'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
                'body_text' => trim((string) ($content['body'] ?? ($content['subtitle'] ?? ($content['description'] ?? '')))) ?: null,
                'promo_text' => trim((string) ($content['promoText'] ?? '')) ?: null,
                'price_box_label' => trim((string) ($content['priceBoxLabel'] ?? '')) ?: null,
                'price_amount' => trim((string) ($content['priceAmount'] ?? '')) ?: null,
                'price_label' => trim((string) ($content['priceLabel'] ?? '')) ?: null,
                'prepaid_title' => trim((string) ($content['prepaidTitle'] ?? '')) ?: null,
                'prepaid_subtitle' => trim((string) ($content['prepaidSubtitle'] ?? '')) ?: null,
                'prepaid_link_text' => trim((string) ($content['prepaidLinkText'] ?? '')) ?: null,
                'prepaid_link_url' => trim((string) ($content['prepaidLinkUrl'] ?? '')) ?: null,
                'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
            ]
        );

        EnjoySectionImage::where('enjoy_section_setting_id', $setting->id)->delete();
        $images = is_array($content['images'] ?? null) ? $content['images'] : [];
        foreach (array_slice($images, 0, 12) as $index => $image) {
            $path = trim((string) $image);
            if ($path === '') {
                continue;
            }
            EnjoySectionImage::create([
                'enjoy_section_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'image_path' => $path,
            ]);
        }
    }

    private function persistTrialCtaData(PageSection $section, array $content): void
    {
        TrialCtaSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'subtitle' => trim((string) ($content['subtitle'] ?? ($content['description'] ?? ''))) ?: null,
                'price_prefix' => trim((string) ($content['pricePrefix'] ?? '')) ?: null,
                'price_suffix' => trim((string) ($content['priceSuffix'] ?? '')) ?: null,
                'price_note' => trim((string) ($content['priceNote'] ?? '')) ?: null,
                'primary_button_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'primary_button_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
                'secondary_button_text' => trim((string) ($content['secondaryCtaText'] ?? '')) ?: null,
                'secondary_button_url' => trim((string) ($content['secondaryCtaUrl'] ?? '')) ?: null,
                'background_image_path' => trim((string) ($content['backgroundImage'] ?? ($content['image'] ?? ''))) ?: null,
                'shape_image_path' => trim((string) ($content['shapeImage'] ?? ($content['secondary_image'] ?? ''))) ?: null,
            ]
        );
    }

    private function persistHomeHeroData(PageSection $section, array $content): void
    {
        $setting = HomeHeroSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? '')) ?: null,
                'title' => trim((string) ($content['title'] ?? '')) ?: null,
                'subtitle' => trim((string) ($content['subtitle'] ?? '')) ?: null,
                'search_placeholder' => trim((string) ($content['searchPlaceholder'] ?? '')) ?: null,
                'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
            ]
        );

        $setting->update([
            'label' => trim((string) ($content['label'] ?? '')) ?: null,
            'title' => trim((string) ($content['title'] ?? '')) ?: null,
            'subtitle' => trim((string) ($content['subtitle'] ?? '')) ?: null,
            'search_placeholder' => trim((string) ($content['searchPlaceholder'] ?? '')) ?: null,
            'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
            'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
        ]);

        HomeHeroChecklistItem::where('home_hero_setting_id', $setting->id)->delete();
        $items = is_array($content['checklist'] ?? null) ? $content['checklist'] : [];
        foreach ($items as $index => $text) {
            $itemText = trim((string) $text);
            if ($itemText === '') {
                continue;
            }
            HomeHeroChecklistItem::create([
                'home_hero_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'text' => $itemText,
            ]);
        }
    }

    private function persistHomeDeviceLogosData(PageSection $section, array $content): void
    {
        HomeDeviceLogo::where('page_section_id', $section->id)->delete();
        $logos = is_array($content['logos'] ?? null) ? $content['logos'] : [];
        foreach ($logos as $index => $logo) {
            if (! is_array($logo)) {
                continue;
            }
            $src = trim((string) ($logo['src'] ?? ''));
            if ($src === '') {
                continue;
            }
            HomeDeviceLogo::create([
                'page_section_id' => $section->id,
                'sort_order' => (int) $index,
                'image_path' => $src,
            ]);
        }
    }

    private function persistWhoWeAreData(PageSection $section, string $pageSlug, array $content): void
    {
        $setting = WhoWeAreSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? '')) ?: null,
                'body_text' => trim((string) ($content['body'] ?? '')) ?: null,
                'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
                'primary_image_path' => null,
                'secondary_image_path' => null,
                'tertiary_image_path' => null,
            ]
        );

        $primary = $pageSlug === 'welcome'
            ? trim((string) ($content['image2'] ?? ''))
            : trim((string) ($content['image1'] ?? ($content['image'] ?? '')));
        $secondary = $pageSlug === 'welcome'
            ? trim((string) ($content['image3'] ?? ''))
            : trim((string) ($content['image2'] ?? ''));
        $tertiary = $pageSlug === 'welcome'
            ? null
            : trim((string) ($content['image3'] ?? ''));

        $setting->update([
            'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
            'title' => trim((string) ($content['title'] ?? '')) ?: null,
            'body_text' => trim((string) ($content['body'] ?? '')) ?: null,
            'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
            'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
            'primary_image_path' => $primary !== '' ? $primary : null,
            'secondary_image_path' => $secondary !== '' ? $secondary : null,
            'tertiary_image_path' => $tertiary !== null && $tertiary !== '' ? $tertiary : null,
        ]);

        WhoWeAreListItem::where('who_we_are_setting_id', $setting->id)->delete();
        $items = is_array($content['list'] ?? null) ? $content['list'] : [];
        foreach ($items as $index => $line) {
            $text = trim((string) $line);
            if ($text === '') {
                continue;
            }
            WhoWeAreListItem::create([
                'who_we_are_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'text' => $text,
            ]);
        }
    }

    private function persistHeroBannerData(PageSection $section, array $content): void
    {
        HeroBannerSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'subtitle' => trim((string) ($content['subtitle'] ?? ($content['body'] ?? ($content['description'] ?? '')))) ?: null,
                'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
                'cta_text' => trim((string) ($content['ctaText'] ?? ($content['linkText'] ?? ''))) ?: null,
                'cta_url' => trim((string) ($content['ctaUrl'] ?? ($content['linkUrl'] ?? ''))) ?: null,
            ]
        );
    }

    private function persistFaqSectionData(PageSection $section, array $content): void
    {
        $label = trim((string) ($content['label'] ?? ($content['name'] ?? '')));
        $title = trim((string) ($content['title'] ?? ($content['headline'] ?? '')));
        $image = trim((string) ($content['image'] ?? ''));

        $setting = FaqSectionSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => $label !== '' ? $label : null,
                'title' => $title !== '' ? $title : null,
                'image_path' => $image !== '' ? $image : null,
            ]
        );

        FaqSectionItem::where('faq_section_setting_id', $setting->id)->delete();
        $items = is_array($content['items'] ?? null) ? $content['items'] : [];
        foreach ($items as $index => $item) {
            if (! is_array($item)) {
                continue;
            }
            $q = trim((string) ($item['q'] ?? ''));
            $a = trim((string) ($item['a'] ?? ''));
            if ($q === '' && $a === '') {
                continue;
            }
            FaqSectionItem::create([
                'faq_section_setting_id' => $setting->id,
                'sort_order' => (int) $index,
                'question' => $q !== '' ? $q : null,
                'answer' => $a !== '' ? $a : null,
            ]);
        }
    }

    private function persistBlogHeaderData(PageSection $section, array $content): void
    {
        BlogHeaderSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'label' => trim((string) ($content['label'] ?? ($content['name'] ?? ''))) ?: null,
                'title' => trim((string) ($content['title'] ?? ($content['headline'] ?? ''))) ?: null,
                'link_text' => trim((string) ($content['linkText'] ?? ($content['ctaText'] ?? ''))) ?: null,
                'link_url' => trim((string) ($content['linkUrl'] ?? ($content['ctaUrl'] ?? ''))) ?: null,
                'image_path' => trim((string) ($content['image'] ?? '')) ?: null,
            ]
        );
    }

    private function persistSetupGuideSectionData(PageSection $section, string $sectionKey, array $content): void
    {
        if (! in_array($sectionKey, ['hero', 'intro', 'steps', 'android_section', 'cta_banner'], true)) {
            return;
        }

        $setting = SetupGuideSectionSetting::updateOrCreate(
            ['page_section_id' => $section->id],
            [
                'section_key' => $sectionKey,
                'title' => null,
                'body_text' => null,
                'image_path' => null,
                'image_alt' => null,
                'subtitle' => null,
                'cta_text' => null,
                'cta_url' => null,
                'download_url' => null,
            ]
        );

        if ($sectionKey === 'hero') {
            $setting->title = trim((string) ($content['title'] ?? '')) ?: null;
            $setting->body_text = trim((string) ($content['paragraph1'] ?? '')) ?: null;
            $setting->image_path = trim((string) ($content['deviceImage'] ?? '')) ?: null;
            $setting->image_alt = trim((string) ($content['deviceImageAlt'] ?? '')) ?: null;
            $setting->subtitle = null;
            $setting->cta_text = null;
            $setting->cta_url = null;
            $setting->download_url = null;
            $setting->save();
            SetupGuideSectionItem::where('setup_guide_section_setting_id', $setting->id)->delete();

            return;
        }

        if ($sectionKey === 'intro') {
            $setting->title = trim((string) ($content['heading'] ?? '')) ?: null;
            $setting->body_text = trim((string) ($content['paragraph1'] ?? '')) ?: null;
            $setting->subtitle = trim((string) ($content['paragraph2'] ?? '')) ?: null;
            $setting->image_path = trim((string) ($content['deviceImage'] ?? '')) ?: null;
            $setting->image_alt = trim((string) ($content['deviceImageAlt'] ?? '')) ?: null;
            $setting->cta_text = null;
            $setting->cta_url = null;
            $setting->download_url = null;
            $setting->save();
            SetupGuideSectionItem::where('setup_guide_section_setting_id', $setting->id)->delete();

            return;
        }

        if ($sectionKey === 'steps') {
            $setting->title = null;
            $setting->body_text = null;
            $setting->image_path = null;
            $setting->image_alt = null;
            $setting->subtitle = null;
            $setting->cta_text = null;
            $setting->cta_url = null;
            $setting->download_url = null;
            $setting->save();

            SetupGuideSectionItem::where('setup_guide_section_setting_id', $setting->id)->delete();
            $items = is_array($content['items'] ?? null) ? $content['items'] : [];
            foreach ($items as $index => $item) {
                if (! is_array($item)) {
                    continue;
                }
                SetupGuideSectionItem::create([
                    'setup_guide_section_setting_id' => $setting->id,
                    'item_type' => 'step_card',
                    'sort_order' => (int) $index,
                    'title' => trim((string) ($item['title'] ?? '')) ?: null,
                    'description' => trim((string) ($item['description'] ?? '')) ?: null,
                    'image_path' => trim((string) ($item['image'] ?? '')) ?: null,
                    'text' => null,
                ]);
            }
            return;
        }

        if ($sectionKey === 'android_section') {
            $setting->title = trim((string) ($content['title'] ?? '')) ?: null;
            $setting->body_text = null;
            $setting->image_path = null;
            $setting->image_alt = null;
            $setting->subtitle = null;
            $setting->cta_text = null;
            $setting->cta_url = null;
            $setting->download_url = trim((string) ($content['downloadUrl'] ?? '')) ?: null;
            $setting->save();

            SetupGuideSectionItem::where('setup_guide_section_setting_id', $setting->id)->delete();
            $steps = is_array($content['steps'] ?? null) ? $content['steps'] : [];
            foreach ($steps as $index => $stepText) {
                $text = trim((string) $stepText);
                if ($text === '') {
                    continue;
                }
                SetupGuideSectionItem::create([
                    'setup_guide_section_setting_id' => $setting->id,
                    'item_type' => 'android_step',
                    'sort_order' => (int) $index,
                    'title' => null,
                    'description' => null,
                    'image_path' => null,
                    'text' => $text,
                ]);
            }
            return;
        }

        $setting->title = trim((string) ($content['title'] ?? '')) ?: null;
        $setting->subtitle = trim((string) ($content['subtitle'] ?? '')) ?: null;
        $setting->cta_text = trim((string) ($content['ctaText'] ?? '')) ?: null;
        $setting->cta_url = trim((string) ($content['ctaUrl'] ?? '')) ?: null;
        $setting->image_path = trim((string) ($content['backgroundImage'] ?? '')) ?: null;
        $setting->body_text = null;
        $setting->image_alt = null;
        $setting->download_url = null;
        $setting->save();

        SetupGuideSectionItem::where('setup_guide_section_setting_id', $setting->id)->delete();
    }

    private function storePublicImage(UploadedFile $file): string
    {
        $base = Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        if ($base === '') {
            $base = 'image';
        }

        // Use server-detected extension to avoid invalid pairs like JPEG bytes saved as .png.
        $base = substr($base, 0, 80);
        $ext = strtolower((string) ($file->guessExtension() ?: $file->getClientOriginalExtension() ?: 'jpg'));
        if ($ext === 'jpeg') {
            $ext = 'jpg';
        }

        $name = $base . '_' . time() . '.' . $ext;
        $dir = public_path('images');

        if (! is_dir($dir)) {
            mkdir($dir, 0755, true);
        }

        $file->move($dir, $name);

        return '/images/' . $name;
    }

    private function deleteLocalImage(string $path): void
    {
        if (! preg_match('#^/images/[a-zA-Z0-9._\-]+$#', $path)) {
            return;
        }

        $file = public_path(ltrim($path, '/'));

        if (is_file($file)) {
            @unlink($file);
        }
    }

    private function validateUploadedImage(?UploadedFile $file): ?string
    {
        if (! $file instanceof UploadedFile || ! $file->isValid()) {
            return 'Please choose a valid image file.';
        }

        $maxBytes = 5 * 1024 * 1024;
        if (($file->getSize() ?? 0) > $maxBytes) {
            return 'Image is too large. Maximum size is 5MB.';
        }

        $allowedMimes = ['image/jpeg', 'image/png'];
        $serverMime = strtolower((string) ($file->getMimeType() ?: ''));
        $clientMime = strtolower((string) ($file->getClientMimeType() ?: ''));

        if (! in_array($serverMime, $allowedMimes, true) && ! in_array($clientMime, $allowedMimes, true)) {
            return 'Only JPG/JPEG and PNG images are allowed.';
        }

        return null;
    }
}
