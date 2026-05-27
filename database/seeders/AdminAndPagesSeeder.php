<?php

namespace Database\Seeders;

use App\Models\Channel;
use App\Models\Page;
use App\Models\PageSection;
use App\Models\Setting;
use App\Models\SidebarMenu;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminAndPagesSeeder extends Seeder
{
    public function run(): void
    {
        // General settings
        $settings = [
            'site_name' => 'Vbox TV',
            'site_logo' => '',
            'site_email' => 'support@vboxtv.com',
            'contact_phone' => '+ 44 7473 445957',
            'footer_text' => 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!',
        ];
        foreach ($settings as $key => $value) {
            Setting::updateOrCreate(
                ['key' => $key],
                ['value' => $value, 'group' => 'general']
            );
        }

        // Default admin (dashboard): admin@gmail.com / 12345678
        User::updateOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'name' => 'Admin',
                'password' => Hash::make('12345678'),
                'is_admin' => true,
                'email_verified_at' => now(),
            ]
        );

        $pagesConfig = $this->getPagesConfig();

        foreach ($pagesConfig as $pageData) {
            $sections = $pageData['sections'] ?? [];
            unset($pageData['sections']);
            $page = Page::updateOrCreate(
                ['slug' => $pageData['slug']],
                ['title' => $pageData['title'], 'meta' => $pageData['meta'] ?? null]
            );
            foreach ($sections as $sec) {
                PageSection::updateOrCreate(
                    ['page_id' => $page->id, 'key' => $sec['key']],
                    ['content' => $sec['content'], 'order' => $sec['order'] ?? 0]
                );
            }
        }

        $this->seedSidebarMenusAndChannels();
    }

    private function seedSidebarMenusAndChannels(): void
    {
        $page = Page::where('slug', 'channel-list')->first();
        if (!$page) {
            return;
        }
        $section = PageSection::where('page_id', $page->id)->where('key', 'sidebar')->first();
        if (!$section) {
            return;
        }
        if (SidebarMenu::where('page_section_id', $section->id)->exists()) {
            return;
        }
        $content = $section->content ?? [];
        $categories = $content['categories'] ?? [];
        $channelsData = $content['channels'] ?? [];
        $menuIdToModel = [];
        foreach ($categories as $index => $cat) {
            if (!is_array($cat)) {
                continue;
            }
            $id = isset($cat['id']) ? trim((string) $cat['id']) : '';
            $label = isset($cat['label']) ? trim((string) $cat['label']) : '';
            if ($id === '' && $label !== '') {
                $id = \Illuminate\Support\Str::slug($label, '_');
            }
            if ($id === '') {
                continue;
            }
            if ($label === '') {
                $label = $id;
            }
            $menu = SidebarMenu::create([
                'page_section_id' => $section->id,
                'menu_id' => $id,
                'label' => $label,
                'sort_order' => $index,
            ]);
            $menuIdToModel[$id] = $menu->id;
        }
        foreach ($channelsData as $index => $ch) {
            if (!is_array($ch)) {
                continue;
            }
            $name = isset($ch['name']) ? trim((string) $ch['name']) : '';
            $category = isset($ch['category']) ? trim((string) $ch['category']) : 'tamil';
            $image = isset($ch['image']) ? trim((string) $ch['image']) : '';
            if ($name === '') {
                continue;
            }
            $sidebarMenuId = $menuIdToModel[$category] ?? SidebarMenu::where('page_section_id', $section->id)->where('menu_id', $category)->value('id');
            if (!$sidebarMenuId && !empty($menuIdToModel)) {
                $sidebarMenuId = reset($menuIdToModel);
            }
            if ($sidebarMenuId) {
                Channel::create([
                    'page_section_id' => $section->id,
                    'sidebar_menu_id' => $sidebarMenuId,
                    'name' => $name,
                    'image' => $image !== '' ? $image : null,
                    'sort_order' => $index,
                ]);
            }
        }
    }

    private function getPagesConfig(): array
    {
        return [
            [
                'title' => 'Home',
                'slug' => 'welcome',
                'meta' => null,
                'sections' => $this->homeSections(),
            ],
            [
                'title' => 'About Us',
                'slug' => 'about-us',
                'meta' => null,
                'sections' => $this->aboutUsSections(),
            ],
            [
                'title' => 'Buy Now',
                'slug' => 'buy-now',
                'meta' => null,
                'sections' => $this->buyNowSections(),
            ],
            [
                'title' => 'Setup Guide',
                'slug' => 'setup-guide',
                'meta' => null,
                'sections' => $this->setupGuideSections(),
            ],
            [
                'title' => 'Channel List',
                'slug' => 'channel-list',
                'meta' => null,
                'sections' => $this->channelListSections(),
            ],
            [
                'title' => 'Contact',
                'slug' => 'contact',
                'meta' => null,
                'sections' => $this->contactSections(),
            ],
            [
                'title' => 'Services',
                'slug' => 'services',
                'meta' => null,
                'sections' => $this->servicesSections(),
            ],
        ];
    }

    private function servicesSections(): array
    {
        return [
            ['key' => 'hero', 'order' => 1, 'content' => [
                'title' => 'Services',
            ]],
            ['key' => 'services_intro', 'order' => 2, 'content' => [
                'label' => 'Our Services',
                'title' => "Let's find what you need",
            ]],
            ['key' => 'faq', 'order' => 3, 'content' => [
                'label' => 'FAQ',
                'title' => 'Find what you want to know',
                'items' => [
                    ['q' => 'Devices that you Support?', 'a' => 'No need "Tech Savvy". You just download the app on your TV and you could tell what to do.'],
                    ['q' => 'How I get technical support from Norflo?', 'a' => 'We offer 24/7 technical support via Live Chat, email, and our Help Center with FAQs and setup guides.'],
                    ['q' => 'How long before I can use the service?', 'a' => 'You can start streaming within minutes after payment. We send your credentials and setup instructions right away.'],
                    ['q' => "What's about Refund Policy?", 'a' => 'We offer a money-back guarantee within the specified period. Check our Terms for full refund policy details.'],
                ],
                'image' => '/images/girl.png',
            ]],
        ];
    }

    private function homeSections(): array
    {
        return [
            ['key' => 'hero', 'order' => 1, 'content' => [
                'label' => 'FAST TV CONNECTION',
                'title' => "Enjoy Top Quality Streaming\nWith Vbox",
                'subtitle' => 'Includes all your favorite channels with local news, live sports, weather,',
                'searchPlaceholder' => 'Search your content here',
                'checklist' => [
                    'Connect several devices at once,',
                    '1000 indian channels FHD',
                    '1000K new and old movies',
                ],
            ]],
            ['key' => 'hero_marquee_images', 'order' => 2, 'content' => [
                'row1' => [
                    '/images/unnamed.jpg',
                    '/images/game-of-thrones.jpg',
                    '/images/the-dark-reign-of-the-shelby-family.jpg',
                ],
                'row2' => [
                    '/images/game-of-thrones.jpg',
                    '/images/the-dark-reign-of-the-shelby-family.jpg',
                    '/images/unnamed.jpg',
                ],
                'row3' => [
                    '/images/the-dark-reign-of-the-shelby-family.jpg',
                    '/images/unnamed.jpg',
                    '/images/game-of-thrones.jpg',
                ],
            ]],
            ['key' => 'device_logos', 'order' => 3, 'content' => [
                'logos' => [
                    ['src' => '/images/android.png', 'alt' => 'Android'],
                    ['src' => '/images/windows.png', 'alt' => 'Windows'],
                    ['src' => '/images/ios.png', 'alt' => 'iOS'],
                    ['src' => '/images/mac.png', 'alt' => 'macOS'],
                    ['src' => '/images/smarttv.png', 'alt' => 'Smart TV'],
                    ['src' => '/images/linux.png', 'alt' => 'Linux'],
                    ['src' => '/images/web-os.png', 'alt' => 'LG webOS'],
                ],
            ]],
            ['key' => 'who_we_are', 'order' => 4, 'content' => [
                'label' => 'Who We Are',
                'title' => 'We are proud to offer the best vbox tv subscriptions',
                'body' => 'Our Best TV subscriptions offer high-quality streaming, with no buffering or lagging. You can easily navigate through channels using our user-friendly interface and enjoy a seamless experience.',
                'list' => [
                    'Connect several devices at once',
                    'Gig download speeds available everywhere',
                    'Wall-to-wall wifi connection',
                ],
                'image' => '/images/about-tv-remote.jpg',
                'image2' => '/images/remote.png',
                'image3' => '/images/person.png',
                'ctaText' => 'Subscribe Now',
                'ctaUrl' => '/contact',
            ]],
            ['key' => 'pricing_plans', 'order' => 5, 'content' => [
                'label' => 'Pricing Plans',
                'title' => 'Our Affordable Pricing Plans',
            ]],
            ['key' => 'our_content', 'order' => 6, 'content' => [
                'label' => 'Our Content',
                'title' => 'More to Stream',
                'body' => 'With our large and comprehensive collection of TV channels, never miss your favorite sports games and TV shows. You can be the first to see your new episode.',
                'paragraph2' => 'Watch exclusive sports channels every week. Get top-rated TV customer service. Bundle your favorite services.',
                'list' => [
                    '500 indian channels 4K',
                    '500K new and old movies',
                ],
                'ctaText' => 'View Content List',
                'ctaUrl' => '/about-us',
                'image' => '/images/our-content-vbox.png',
            ]],
            ['key' => 'enjoy', 'order' => 7, 'content' => [
                'label' => 'Enjoy Your Time',
                'title' => 'Enjoy watching now Movies, Series, Shows, Serial, Anime and More',
                'subtitle' => 'Everything you need to enjoy your time',
                'ctaText' => 'Get It Now',
                'ctaUrl' => '/buy-now',
                'images' => [
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                    '/images/venom.jpg',
                ],
            ]],
            ['key' => 'trial_cta', 'order' => 8, 'content' => [
                'label' => 'TRIAL',
                'title' => "Start now. Don't hesitate to test our service",
                'subtitle' => 'Test account. Get full access to all channels and VOD',
                'pricePrefix' => 'free',
                'priceSuffix' => '/ 1 Days',
                'priceNote' => '1 Days Test Satisfied',
                'ctaText' => 'Test Now Our Service',
                'ctaUrl' => '/buy-now',
                'secondaryCtaText' => 'Call: +44 7473445957 For Any Enquiry',
                'secondaryCtaUrl' => 'tel:+447473445957',
                'backgroundImage' => '/images/services.png',
                'shapeImage' => '/images/shape.png',
            ]],
            ['key' => 'benefits', 'order' => 9, 'content' => [
                'items' => [
                    ['icon' => 'satellite', 'title' => 'Top Rated Channels', 'desc' => 'Enjoy Top rated TV channels with the best streaming experience.'],
                    ['icon' => 'wifi', 'title' => 'Fast Connected', 'desc' => 'Once you sign up. You get access instantly with same login credentials.'],
                    ['icon' => 'clock', 'title' => 'Support 24/7', 'desc' => 'Get a 24 hours 7 days a week Technical Support.'],
                    ['icon' => 'shield', 'title' => 'Privacy & Security', 'desc' => 'With one time payments and 256-Bit encryption module. Your minimal data is safe.'],
                    ['icon' => 'tv', 'title' => 'DIY Installations', 'desc' => 'No need "Tech Savvy". You just download the app on your TV and you could tell what to do.'],
                    ['icon' => 'tag', 'title' => 'Best Pricing Plans', 'desc' => 'You will not find a second place to save the money with such Quality Standards.'],
                ],
            ]],
            ['key' => 'benefits_stats', 'order' => 10, 'content' => [
                'stats' => [
                    ['target' => 5, 'label' => 'YEARS OF EXPERIENCE'],
                    ['target' => 100, 'label' => 'BANDWIDTH CAPACITY'],
                    ['target' => 1000, 'label' => 'TV CHANNELS'],
                    ['target' => 99, 'label' => 'UPTIME GUARANTEE'],
                    ['target' => 50000, 'label' => 'SATISFIED CLIENTS'],
                ],
            ]],
            ['key' => 'faq', 'order' => 11, 'content' => [
                'label' => 'FAQ',
                'title' => 'Find what you want to know',
                'image' => '/images/faq.png',
                'items' => [
                    ['q' => 'What Devices Are Supported for Vbox TV?', 'a' => 'Smart TVs (Samsung, LG, etc.), Streaming Devices (Firestick, Roku, Chromecast, NVIDIA Shield), Mobile Devices (Android, iOS), Computers (Windows, Mac), Gaming Consoles (PlayStation, Xbox).'],
                    ['q' => 'Do I Need Technical Skills to Set Up IPTV?', 'a' => 'No. Our IPTV service is designed to be user-friendly. You can download the app on your TV and follow simple on-screen steps. We also provide step-by-step guides and support if you need help.'],
                    ['q' => 'How Can I Get Technical Support for IPTV?', 'a' => 'We offer 24/7 technical support. You can reach us via phone, email, or live chat. Our team is ready to help with setup, troubleshooting, and any questions about your service.'],
                    ['q' => 'What Channels Are Included in Your IPTV Service?', 'a' => 'Our service includes 1000+ channels in FHD, including local news, sports, entertainment, and international content. You also get access to thousands of movies and VOD titles.'],
                    ['q' => 'Can I Watch Live Sports on IPTV?', 'a' => 'Yes. We include popular sports channels and PPV events so you can watch live sports, matches, and major tournaments in high quality.'],
                ],
            ]],
        ];
    }

    private function aboutUsSections(): array
    {
        return [
            ['key' => 'hero', 'order' => 1, 'content' => [
                'headline' => 'Norflo is the fastest internet provider in whole Europe to the mass communication',
                'image' => '/images/aboutushero.png',
            ]],
            ['key' => 'who_we_are', 'order' => 2, 'content' => [
                'label' => 'Who We Are',
                'title' => 'We are proud to offer the best vbox tv subscriptions',
                'body' => 'Our Best TV subscriptions offer high-quality streaming, with no buffering or lagging. You can easily navigate through channels using our user-friendly interface and enjoy a seamless experience.',
                'list' => [
                    'Connect several devices at once',
                    'Gig download speeds available everywhere',
                    'Wall-to-wall wifi connection',
                ],
                'image1' => '/images/about-tv-remote.jpg',
                'image2' => '/images/remote.png',
                'image3' => '/images/person.png',
                'ctaText' => 'Subscribe Now',
                'ctaUrl' => '/contact',
            ]],
            ['key' => 'powering_daily_life', 'order' => 3, 'content' => [
                'label' => 'POWERING DAILY LIFE',
                'title' => 'Do More Of What You Love Every Day',
                'image' => '/images/about.png',
                'priceLabel' => 'Affordable Home Packages',
                'priceSubLabel' => 'Starting At',
                'priceAmount' => '$84.00',
                'heading' => 'Save On Internet With Mobile',
                'body' => "WFH life gets easier from the company that has America's fastest download speeds on a fiber-powered network.",
                'list' => [
                    'Connect several devices at once',
                    'Gig download speeds available everywhere',
                    'Wall-to-wall wifi connection',
                ],
                'ctaText' => 'Shop Internet Plans',
                'ctaUrl' => '/channel-list',
                'sidebarItems' => ['Zoom Through The Day', 'Game Your System', 'Stream Your Fave Flicks'],
            ]],
            ['key' => 'mission_vision', 'order' => 4, 'content' => [
                'missionLabel' => 'MISSION',
                'missionTitle' => 'Our Mission',
                'missionList' => [
                    'Connect several devices at once', 'Seamless Streaming Experience', 'Innovation in Technology',
                    'Customer-Centric Approach', 'Data Security and Privacy', 'Reliability and Uptime', 'Collaboration and Partnerships',
                    'Affordability and Accessibility', 'Community Engagement', 'Environmental Responsibility',
                ],
                'missionImage' => '/images/ourmision.png',
                'visionLabel' => 'VISION',
                'visionTitle' => 'Our Vision',
                'visionList' => [
                    ['title' => 'Global Connectivity Leader:', 'desc' => 'To be recognized as a global leader in providing cutting-edge broadband and streaming services, setting the standard for connectivity innovation.'],
                    ['title' => 'Empowering Digital Lifestyles:', 'desc' => 'To be recognized as a global leader in providing cutting-edge broadband and streaming services, setting the standard for connectivity innovation.'],
                    ['title' => 'Pioneering Technological Excellence:', 'desc' => 'To be recognized as a global leader in providing cutting-edge broadband and streaming services, setting the standard for connectivity innovation.'],
                ],
                'visionImage' => '/images/ourvision.png',
            ]],
            ['key' => 'brand_carousel', 'order' => 5, 'content' => [
                'images' => [
                    '/images/brand1.png', '/images/brand2.png', '/images/brand3.png', '/images/brand4.png',
                    '/images/brand5.png', '/images/brand6.png', '/images/brand7.png',
                ],
            ]],
            ['key' => 'enjoy', 'order' => 6, 'content' => [
                'label' => 'ENJOY',
                'title' => "Enjoy sports, movies, TV shows\n& more",
                'body' => 'With our large and comprehensive collection of TV channels, never miss your favorite sports games and TV shows.',
                'image' => '/images/enjoy.png',
                'promoText' => 'Subscribe Nestor TV Box & Get Free Wi-Fi For 1 Month',
                'priceAmount' => '$49.99',
                'priceLabel' => '/month',
                'priceBoxLabel' => 'STARTING FROM',
                'prepaidTitle' => 'Nestor prepaid internet',
                'prepaidSubtitle' => 'Only pay for the internet you need',
                'prepaidLinkText' => 'Learn More',
                'prepaidLinkUrl' => '/contact',
                'ctaText' => 'View All Pricing Plan',
                'ctaUrl' => '/buy-now',
            ]],
            ['key' => 'benefits_stats', 'order' => 7, 'content' => [
                'stats' => [
                    ['target' => 5, 'displayValue' => '5+', 'label' => 'YEARS OF EXPERIENCE'],
                    ['target' => 100, 'displayValue' => '100GB', 'label' => 'BANDWIDTH CAPACITY'],
                    ['target' => 1000, 'displayValue' => '1K', 'label' => 'TV CHANNELS'],
                    ['target' => 99, 'displayValue' => '99%', 'label' => 'UPTIME GUARANTEE'],
                    ['target' => 50000, 'displayValue' => '50K+', 'label' => 'SATISFIED CLIENTS'],
                ],
            ]],
            ['key' => 'faq', 'order' => 8, 'content' => [
                'label' => 'FAQ',
                'title' => 'Find what you want to know',
                'items' => [
                    ['q' => 'Devices that you Support?', 'a' => 'No need "Tech Savvy". You just download the app on your TV and you could tell what to do.'],
                    ['q' => 'How I get technical support from Norflo?', 'a' => 'We offer 24/7 technical support via Live Chat, email, and our Help Center with FAQs and setup guides.'],
                    ['q' => 'How long before I can use the service?', 'a' => 'You can start streaming within minutes after payment. We send your credentials and setup instructions right away.'],
                    ['q' => "What's about Refund Policy?", 'a' => 'We offer a money-back guarantee within the specified period. Check our Terms for full refund policy details.'],
                ],
                'image' => '/images/girl.png',
            ]],
            ['key' => 'blog_header', 'order' => 9, 'content' => [
                'label' => 'Blog',
                'title' => 'Our Latest Articles To Show',
                'linkText' => 'View All Articles',
                'linkUrl' => '/blog',
            ]],
        ];
    }

    private function buyNowSections(): array
    {
        return [
            ['key' => 'hero', 'order' => 1, 'content' => [
                'title' => 'Buy Now',
            ]],
            ['key' => 'coverages', 'order' => 2, 'content' => [
                'label' => 'Our Coverages',
                'title' => "Let's Find Your Area",
                'cards' => [
                    ['image' => '/images/europe.png', 'title' => 'Europe', 'link' => '/packages/europe'],
                    ['image' => '/images/United-Kingdom.png', 'title' => 'United Kingdom', 'link' => '/packages/united-kingdom'],
                    ['image' => '/images/australia.png', 'title' => 'Australia', 'link' => '/packages/australia'],
                    ['image' => '/images/switzerland.png', 'title' => 'Switzerland', 'link' => '/packages/switzerland'],
                    ['image' => '/images/other.jpg', 'title' => 'Other Countries', 'link' => '/packages/other-countries'],
                ],
            ]],
        ];
    }

    private function setupGuideSections(): array
    {
        return [
            ['key' => 'hero', 'order' => 1, 'content' => [
                'title' => 'Setup Guide',
            ]],
            ['key' => 'intro', 'order' => 2, 'content' => [
                'paragraph1' => 'V Box TV is an internet based Indian TV service in the UK. We provide the best 4K TV Set top Box which works flawlessly through the internet connection, simple as that. All you need is a broadband internet connection of 10 Mbit/s.',
                'paragraph2' => 'V Box TV can be watched in two simple ways.',
                'heading' => '1. Connect V Box TV Box to Your TV',
                'deviceImage' => '/images/device.png',
                'deviceImageAlt' => 'V Box TV set-top box rear panel showing Ethernet, HDMI, AV, and power ports',
            ]],
            ['key' => 'steps', 'order' => 3, 'content' => [
                'items' => [
                    ['image' => '/images/plug.png', 'title' => 'Step 1', 'description' => 'Connect the power adapter to the power port of TV Box.'],
                    ['image' => '/images/cable.png', 'title' => 'Step 2', 'description' => 'Connect the Audio and Video with TV Using HDMI cable.'],
                    ['image' => '/images/ethernet.png', 'title' => 'Step 3', 'description' => 'Connect the Internet Router using Ethernet Cable.'],
                ],
            ]],
            ['key' => 'android_section', 'order' => 4, 'content' => [
                'title' => 'How to Install on Android Devices',
                'steps' => [
                    'Download App',
                    'Install the application',
                    'Login into the App',
                ],
            ]],
            ['key' => 'cta_banner', 'order' => 5, 'content' => [
                'title' => 'EXACTLY !! Convert any TV to SMART TV with V Box TV Box',
                'subtitle' => 'You can watch your favorite Indian TV channels LIVE in Ultra High Definition! Highly stable and reliable Indian TV in UK!',
                'ctaText' => 'Order Now',
                'ctaUrl' => '/buy-now',
                'backgroundImage' => '/images/cta-damask.png',
            ]],
        ];
    }

    private function channelListSections(): array
    {
        return [
            ['key' => 'header', 'order' => 1, 'content' => [
                'brandSubtitle' => 'VboxTV Channel Hub',
                'mainTitle' => 'VboxTV Channel Hub',
                'titleLine1' => 'VboxTV',
                'titleLine2' => ' Channel',
                'titleLine3' => ' Hub',
                'subtitle' => 'Experience the Best Tamil Entertainment',
            ]],
            ['key' => 'sidebar', 'order' => 2, 'content' => [
                'browseLabel' => 'Browse Channels',
                'items' => [
                    ['id' => 'all', 'label' => 'All Channels', 'icon' => 'globe', 'count' => 520],
                    ['id' => 'favorites', 'label' => 'Favorites', 'icon' => 'heart', 'count' => 0],
                ],
                'categoriesLabel' => 'Categories',
                'categories' => [
                    ['id' => 'tamil', 'label' => 'Tamil', 'count' => 75],
                    ['id' => 'sinhala', 'label' => 'Sinhala', 'count' => 25],
                    ['id' => 'sports', 'label' => 'Sports', 'count' => 48],
                    ['id' => 'kids', 'label' => 'Kids', 'count' => 71],
                    ['id' => 'religion', 'label' => 'Religion', 'count' => 8],
                ],
                'channels' => [
                    ['name' => 'Thaaitv', 'category' => 'tamil', 'image' => ''],
                    ['name' => 'Star Vijay TV', 'category' => 'tamil', 'image' => ''],
                    ['name' => 'Star Vijay HD', 'category' => 'tamil', 'image' => ''],
                    ['name' => 'Star Vijay Europe', 'category' => 'tamil', 'image' => ''],
                    ['name' => 'Vijay Super', 'category' => 'tamil', 'image' => ''],
                    ['name' => 'Zee Tamil', 'category' => 'tamil', 'image' => ''],
                    ['name' => 'Sun TV', 'category' => 'tamil', 'image' => ''],
                    ['name' => 'Sports 1 HD', 'category' => 'sports', 'image' => ''],
                    ['name' => 'Sports 2', 'category' => 'sports', 'image' => ''],
                    ['name' => 'Kids Channel', 'category' => 'kids', 'image' => ''],
                    ['name' => 'Sinhala TV', 'category' => 'sinhala', 'image' => ''],
                    ['name' => 'Religion Channel', 'category' => 'religion', 'image' => ''],
                ],
            ]],
            ['key' => 'search', 'order' => 3, 'content' => [
                'placeholder' => 'Search for a channel (e.g., Star Vijay, Zee Tamil)...',
            ]],
        ];
    }

    private function contactSections(): array
    {
        return [
            ['key' => 'hero', 'order' => 1, 'content' => [
                'title' => 'Contact Us',
            ]],
            ['key' => 'contact_intro', 'order' => 2, 'content' => [
                'label' => 'Contact',
                'title' => 'We always love to get in touch',
            ]],
            ['key' => 'contact_cards', 'order' => 3, 'content' => [
                'cards' => [
                    ['type' => 'location', 'title' => 'Location', 'lines' => ['1485 Bayshore Blvd. Ste 154, San Francisco, CA 95124']],
                    ['type' => 'phone', 'title' => 'Phone', 'lines' => ['+ 44 (20) 37690498', '+ 44 (20) 37690498', '+ 44 (20) 37690498']],
                    ['type' => 'mail', 'title' => 'Mail', 'lines' => []],
                ],
            ]],
            ['key' => 'form_intro', 'order' => 4, 'content' => [
                'label' => 'Send us a message',
                'title' => 'We will be in touch shortly',
                'description' => "We'd love to hear from you! If you have any questions, comments, or feedback about our services, please don't hesitate to get in touch with us using one of the methods below.",
            ]],
            ['key' => 'map_embed', 'order' => 5, 'content' => [
                'src' => 'https://www.google.com/maps?q=1485+Bayshore+Blvd+%23154,+San+Francisco,+CA+94124&z=15&output=embed',
            ]],
        ];
    }
}
