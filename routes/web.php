<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Admin\AdminContactController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminRegionPackageController;
use App\Http\Controllers\Admin\AdminPageController;
use App\Http\Controllers\Admin\AdminPopupController;
use App\Http\Controllers\Admin\AdminProfileController;
use App\Http\Controllers\Admin\AdminSettingController;
use App\Models\Page;
use App\Models\RegionPackagePage;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    $page = Page::where('slug', 'welcome')
        ->with([
            'sections' => function ($q) {
                $q->with([
                    'homeHeroSetting.checklistItems',
                    'homeDeviceLogos',
                    'whoWeAreSetting.listItems',
                    'pricingPlanSetting.cards',
                    'ourContentSetting.listItems',
                    'enjoySectionSetting.images',
                    'trialCtaSetting',
                    'benefitSectionSetting.items',
                    'benefitsStatsSetting.items',
                    'faqSectionSetting.items',
                    'heroMarqueeImages',
                ]);
            },
            'genericSections.contents',
        ])
        ->first();
    $pageSections = $page ? $page->getSectionsKeyed() : [];
    if ($page && $page->relationLoaded('sections')) {
        foreach ($page->sections as $section) {
            if ($section->key === 'hero') {
                $pageSections['hero'] = $section->getHomeHeroContentArray();
            }
            if ($section->key === 'device_logos') {
                $pageSections['device_logos'] = $section->getHomeDeviceLogosContentArray();
            }
            if ($section->key === 'who_we_are') {
                $pageSections['who_we_are'] = $section->getWhoWeAreContentArray();
            }
            if ($section->key === 'pricing_plans') {
                $pageSections['pricing_plans'] = $section->getPricingPlansContentArray();
            }
            if ($section->key === 'our_content') {
                $pageSections['our_content'] = $section->getOurContentContentArray();
            }
            if ($section->key === 'enjoy') {
                $pageSections['enjoy'] = $section->getEnjoyContentArray();
            }
            if ($section->key === 'trial_cta') {
                $pageSections['trial_cta'] = $section->getTrialCtaContentArray();
            }
            if ($section->key === 'benefits') {
                $pageSections['benefits'] = $section->getBenefitsContentArray();
            }
            if ($section->key === 'benefits_stats') {
                $pageSections['benefits_stats'] = $section->getBenefitsStatsContentArray();
            }
            if ($section->key === 'faq') {
                $pageSections['faq'] = $section->getFaqContentArray();
            }
            if ($section->key === 'hero_marquee_images') {
                $legacy = (array) ($pageSections['hero_marquee_images'] ?? []);
                $pageSections['hero_marquee_images'] = array_merge($legacy, $section->getHeroMarqueeRows());
            }
        }
    }
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'pageSections' => $pageSections,
    ]);
});

Route::get('/buy-now', function () {
    $page = Page::where('slug', 'buy-now')
        ->with([
            'sections' => function ($q) {
                $q->with(['coverageSetting.cards', 'heroBannerSetting']);
            },
            'genericSections.contents',
        ])
        ->first();
    $pageSections = $page ? $page->getSectionsKeyed() : [];
    if ($page && $page->relationLoaded('sections')) {
        foreach ($page->sections as $section) {
            if ($section->key === 'coverages') {
                $pageSections['coverages'] = $section->getCoverageContentArray();
            }
            if ($section->key === 'hero') {
                $pageSections['hero'] = $section->getHeroBannerContentArray();
            }
        }
    }
    return Inertia::render('BuyNow', [
        'pageSections' => $pageSections,
    ]);
})->name('buy-now');

Route::get('/packages/{region}', function (string $region) {
    $page = RegionPackagePage::query()
        ->where('region_slug', $region)
        ->with('coverageCard')
        ->first();

    if (! $page) {
        abort(404);
    }

    $page->ensureTabs();
    $packagePage = $page->toContentArray();

    $regionTitle = (string) ($page->coverageCard?->title ?? ucwords(str_replace('-', ' ', $region)));

    return Inertia::render('BuyNowRegion', [
        'region' => [
            'slug' => $region,
            'title' => $regionTitle,
            'image' => (string) ($page->coverageCard?->image_path ?? ''),
        ],
        'packagePage' => $packagePage,
    ]);
})->where('region', '[a-z0-9\-]+')->name('packages.region');

Route::redirect('/buy-now/{region}', '/packages/{region}', 301)
    ->where('region', '[a-z0-9\-]+');

Route::get('/services', function () {
    $page = Page::where('slug', 'services')
        ->with([
            'sections' => function ($q) {
                $q->with(['servicesIntroSetting.cards', 'faqSectionSetting.items', 'heroBannerSetting']);
            },
            'genericSections.contents',
        ])
        ->first();
    $pageSections = $page ? $page->getSectionsKeyed() : [];
    if ($page && $page->relationLoaded('sections')) {
        foreach ($page->sections as $section) {
            if ($section->key === 'services_intro') {
                $pageSections['services_intro'] = $section->getServicesIntroContentArray();
            }
            if ($section->key === 'faq') {
                $pageSections['faq'] = $section->getFaqContentArray();
            }
            if ($section->key === 'hero') {
                $pageSections['hero'] = $section->getHeroBannerContentArray();
            }
        }
    }
    return Inertia::render('Services', [
        'pageSections' => $pageSections,
    ]);
})->name('services');

Route::get('/setup-guide', function () {
    $page = Page::where('slug', 'setup-guide')
        ->with([
            'sections' => function ($q) {
                $q->with(['setupGuideSectionSetting.items']);
            },
            'genericSections.contents',
        ])
        ->first();
    $pageSections = $page ? $page->getSectionsKeyed() : [];
    if ($page && $page->relationLoaded('sections')) {
        foreach ($page->sections as $section) {
            if (in_array($section->key, ['hero', 'intro', 'steps', 'android_section', 'cta_banner'], true)) {
                $pageSections[$section->key] = $section->getSetupGuideSectionContentArray();
            }
        }
    }
    return Inertia::render('SetupGuide', [
        'pageSections' => $pageSections,
    ]);
})->name('setup-guide');

Route::get('/channel-list', function () {
    $page = Page::where('slug', 'channel-list')->with([
        'sections' => function ($q) {
            $q->with(['sidebarMenus', 'channels.sidebarMenu', 'channelListHeaderSetting', 'channelListSidebarSetting', 'channelListSearchSetting']);
        },
        'genericSections.contents',
    ])->first();
    $pageSections = $page ? $page->getSectionsKeyed() : [];
    if ($page) {
        $header = $page->sections->firstWhere('key', 'header');
        if ($header && $header->relationLoaded('channelListHeaderSetting') && $header->channelListHeaderSetting) {
            $headerContent = (array) ($pageSections['header'] ?? []);
            $headerContent['mainTitle'] = $header->channelListHeaderSetting->main_title ?? ($headerContent['mainTitle'] ?? '');
            $headerContent['subtitle'] = $header->channelListHeaderSetting->subtitle ?? ($headerContent['subtitle'] ?? '');
            $headerContent['titleLine1'] = $headerContent['mainTitle'] ?? '';
            $headerContent['titleLine2'] = '';
            $headerContent['titleLine3'] = '';
            $pageSections['header'] = $headerContent;
        }

        $sidebar = $page->sections->firstWhere('key', 'sidebar');
        if ($sidebar && $sidebar->relationLoaded('sidebarMenus')) {
            // Start from normalized section payload so latest admin-saved values are reflected.
            $content = (array) ($pageSections['sidebar'] ?? $sidebar->content ?? []);
            if ($sidebar->relationLoaded('channelListSidebarSetting') && $sidebar->channelListSidebarSetting) {
                $content['brandSubtitle'] = $sidebar->channelListSidebarSetting->brand_subtitle ?? ($content['brandSubtitle'] ?? '');
                $content['browseLabel'] = $sidebar->channelListSidebarSetting->browse_label ?? ($content['browseLabel'] ?? '');
                $content['categoriesLabel'] = $sidebar->channelListSidebarSetting->categories_label ?? ($content['categoriesLabel'] ?? '');
            }
            $content['categories'] = $sidebar->sidebarMenus->map(fn ($m) => [
                'id' => $m->menu_id,
                'label' => $m->label,
                'count' => $sidebar->channels->where('sidebar_menu_id', $m->id)->count(),
            ])->toArray();
            $content['channels'] = $sidebar->channels->map(function ($c) {
                $img = $c->image ?? '';
                $image = ($img !== '' && strtolower((string) $img) !== 'null') ? (string) $img : '';
                return [
                    'id' => $c->id,
                    'name' => $c->name,
                    'image' => $image,
                    'popular' => (bool) ($c->is_popular ?? false),
                    'hd' => (bool) ($c->is_hd ?? false),
                    'news' => (bool) ($c->is_news ?? false),
                    'category' => $c->sidebarMenu->menu_id,
                ];
            })->toArray();
            $pageSections['sidebar'] = $content;
        }

        $search = $page->sections->firstWhere('key', 'search');
        if ($search) {
            $pageSections['search'] = $search->getChannelListSearchContentArray();
        }
    }
    return Inertia::render('ChannelList', [
        'pageSections' => $pageSections,
    ]);
})->name('channel-list');

Route::get('/about-us', function () {
    $page = Page::where('slug', 'about-us')
        ->with([
            'sections' => function ($q) {
                $q->with([
                    'heroBannerSetting',
                    'whoWeAreSetting.listItems',
                    'poweringDailyLifeSetting.items',
                    'missionVision.items',
                    'brandCarouselLogos',
                    'enjoySectionSetting.images',
                    'faqSectionSetting.items',
                    'benefitsStatsSetting.items',
                    'blogHeaderSetting',
                ]);
            },
            'genericSections.contents',
        ])
        ->first();
    $pageSections = $page ? $page->getSectionsKeyed() : [];
    if ($page && $page->relationLoaded('sections')) {
        foreach ($page->sections as $section) {
            if ($section->key === 'hero') {
                $pageSections['hero'] = $section->getHeroBannerContentArray();
            }
            if ($section->key === 'who_we_are') {
                $pageSections['who_we_are'] = $section->getWhoWeAreContentArray();
            }
            if ($section->key === 'powering_daily_life') {
                $pageSections['powering_daily_life'] = $section->getPoweringDailyLifeContentArray();
            }
            if ($section->key === 'mission_vision') {
                $pageSections['mission_vision'] = $section->getMissionVisionContentArray();
            }
            if ($section->key === 'brand_carousel') {
                $pageSections['brand_carousel'] = $section->getBrandCarouselContentArray();
            }
            if ($section->key === 'enjoy') {
                $pageSections['enjoy'] = $section->getEnjoyContentArray();
            }
            if ($section->key === 'benefits_stats') {
                $pageSections['benefits_stats'] = $section->getBenefitsStatsContentArray();
            }
            if ($section->key === 'faq') {
                $pageSections['faq'] = $section->getFaqContentArray();
            }
            if ($section->key === 'blog_header') {
                $pageSections['blog_header'] = $section->getBlogHeaderContentArray();
            }
        }
    }
    return Inertia::render('AboutUs', [
        'pageSections' => $pageSections,
    ]);
})->name('about-us');

Route::get('/contact', function () {
    $page = Page::where('slug', 'contact')
        ->with([
            'sections' => function ($q) {
                $q->with([
                    'heroBannerSetting',
                    'contactBlockSetting',
                    'contactCards.lines',
                    'contactMapEmbed',
                ]);
            },
            'genericSections.contents',
        ])
        ->first();
    $pageSections = $page ? $page->getSectionsKeyed() : [];
    if ($page && $page->relationLoaded('sections')) {
        foreach ($page->sections as $section) {
            if ($section->key === 'hero') {
                $pageSections['hero'] = $section->getHeroBannerContentArray();
            }
            if (in_array($section->key, ['contact_intro', 'form_intro'], true)) {
                $pageSections[$section->key] = $section->getContactBlockContentArray();
            }
            if ($section->key === 'contact_cards') {
                $pageSections['contact_cards'] = $section->getContactCardsContentArray();
            }
            if ($section->key === 'map_embed') {
                $pageSections['map_embed'] = $section->getContactMapEmbedContentArray();
            }
        }
    }
    return Inertia::render('Contact', [
        'pageSections' => $pageSections,
    ]);
})->name('contact');

Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';

Route::prefix('admin')->name('admin.')->middleware(['auth', 'admin'])->group(function () {
    Route::get('/', [AdminDashboardController::class, 'index'])->name('dashboard');
    Route::get('/settings', [AdminSettingController::class, 'edit'])->name('settings.edit');
    Route::post('/settings', [AdminSettingController::class, 'update'])->name('settings.update');
    Route::post('/settings/logo', [AdminSettingController::class, 'uploadLogo'])->name('settings.logo.upload');
    Route::delete('/settings/logo', [AdminSettingController::class, 'removeLogo'])->name('settings.logo.remove');
    Route::get('/region-packages', [AdminRegionPackageController::class, 'index'])->name('region-packages.index');
    Route::get('/region-packages/cta/edit', [AdminRegionPackageController::class, 'editCta'])->name('region-packages.cta.edit');
    Route::put('/region-packages/cta', [AdminRegionPackageController::class, 'updateCta'])->name('region-packages.cta.update');
    Route::get('/region-packages/faq/edit', [AdminRegionPackageController::class, 'editFaq'])->name('region-packages.faq.edit');
    Route::put('/region-packages/faq', [AdminRegionPackageController::class, 'updateFaq'])->name('region-packages.faq.update');
    Route::get('/region-packages/{region}/edit', [AdminRegionPackageController::class, 'edit'])->name('region-packages.edit');
    Route::put('/region-packages/{region}', [AdminRegionPackageController::class, 'update'])->name('region-packages.update');
    Route::get('/pages', [AdminPageController::class, 'index'])->name('pages.index');
    Route::get('/pages/{page}/edit', [AdminPageController::class, 'edit'])->name('pages.edit');
    Route::put('/pages/{page}', [AdminPageController::class, 'update'])->name('pages.update');
    Route::put('/pages/{page}/sections/{section}', [AdminPageController::class, 'updateSection'])->name('pages.sections.update');
    Route::post('/pages/{page}/sections/{section}/hero-marquee/upload', [AdminPageController::class, 'uploadHeroMarqueeImage'])->name('pages.sections.hero-marquee.upload');
    Route::post('/pages/{page}/sections/{section}/hero-marquee/remove', [AdminPageController::class, 'removeHeroMarqueeImage'])->name('pages.sections.hero-marquee.remove');
    Route::post('/upload-image', [AdminPageController::class, 'uploadImage'])->name('upload.image');
    Route::get('/contacts', [AdminContactController::class, 'index'])->name('contacts.index');
    Route::get('/contacts/{contact}', [AdminContactController::class, 'show'])->name('contacts.show');
    Route::post('/contacts/{contact}/read', [AdminContactController::class, 'markRead'])->name('contacts.read');
    Route::delete('/contacts/{contact}', [AdminContactController::class, 'destroy'])->name('contacts.destroy');
    Route::get('/popups', [AdminPopupController::class, 'index'])->name('popups.index');
    Route::get('/popups/create', [AdminPopupController::class, 'create'])->name('popups.create');
    Route::post('/popups', [AdminPopupController::class, 'store'])->name('popups.store');
    Route::get('/popups/{popup}/edit', [AdminPopupController::class, 'edit'])->name('popups.edit');
    Route::put('/popups/{popup}', [AdminPopupController::class, 'update'])->name('popups.update');
    Route::delete('/popups/{popup}', [AdminPopupController::class, 'destroy'])->name('popups.destroy');
    Route::get('/profile', [AdminProfileController::class, 'edit'])->name('profile.edit');
    Route::post('/profile', [AdminProfileController::class, 'update'])->name('profile.update');
});
