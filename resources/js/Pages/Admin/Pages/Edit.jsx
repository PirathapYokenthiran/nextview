import AdminLayout from '@/Layouts/AdminLayout';
import { getCsrfToken, heroMarqueeToFormJson, normalizeHeroMarquee, parseHeroMarqueeForm } from '@/utils/heroMarquee';
import { Head, Link, useForm, router, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

function RemovePointButton({ onClick, label = 'Remove point' }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            title={label}
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-rose-200 bg-white text-rose-600 shadow-sm transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
        >
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
    );
}

const sectionKeyLabels = {
    hero: 'Hero / Banner',
    who_we_are: 'Who We Are',
    hero_marquee_images: 'Hero Marquee Images',
    device_logos: 'Device Logos',
    benefits: 'Benefits',
    benefits_stats: 'Stats Bar',
    pricing_plans: 'Pricing Plans',
    our_content: 'Our Content / More to Stream',
    faq: 'FAQ',
    services_intro: "Let's Find What You Need",
    powering_daily_life: 'Powering Daily Life',
    mission_vision: 'Mission & Vision',
    brand_carousel: 'Brand Carousel',
    enjoy: 'Enjoy Your Time',
    trial_cta: 'Trial CTA',
    blog_header: 'Blog Header',
    coverages: 'Coverages',
    intro: 'Intro',
    steps: 'Steps',
    android_section: 'Android Section',
    cta_banner: 'CTA Banner',
    header: 'Header',
    sidebar: 'Sidebar',
    search: 'Search',
    contact_intro: 'Contact Intro',
    contact_cards: 'Contact Cards',
    form_intro: 'Form Intro',
    map_embed: 'Map Embed',
};

const setupGuideDefaults = {
    introText:
        'V Box TV is an internet based Indian TV service in the UK. We provide the best 4K TV Set top Box which works flawlessly through the internet connection, simple as that. All you need is a broadband internet connection of 10 Mbit/s.',
    deviceImage: '/images/device.png',
    stepItems: [
        { image: '/images/plug.png', title: 'Step 1', description: 'Connect the power adapter to the power port of TV Box.' },
        { image: '/images/cable.png', title: 'Step 2', description: 'Connect the Audio and Video with TV Using HDMI cable.' },
        { image: '/images/ethernet.png', title: 'Step 3', description: 'Connect the Internet Router using Ethernet Cable.' },
    ],
    androidSectionTitle: 'How to Install on Android Devices',
    androidSectionSteps: ['Download App', 'Install the application', 'Login into the App'],
};

const servicesIntroDefaultCards = [
    { icon: 'live_tv', title: 'Live Tv', description: 'Our Best broadband service offer high-quality streaming.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'movies', title: 'Movies', description: 'Our Best broadband service offer high-quality streaming.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'web_series', title: 'Web Series', description: 'Our Best broadband service offer high-quality streaming.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'sports', title: 'Sports', description: 'Live sports and events in HD.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'kids', title: 'Kids', description: 'Family-friendly channels and content.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'documentaries', title: 'Documentaries', description: 'Discover real stories and facts.', readMoreText: 'Read More', link: '/about-us' },
];

const benefitsDefaultItems = [
    { icon: 'satellite', title: 'Top Rated Channels', desc: 'Enjoy Top rated TV channels with the best streaming experience.' },
    { icon: 'wifi', title: 'Fast Connected', desc: 'Once you sign up. You get access instantly with same login credentials.' },
    { icon: 'clock', title: 'Support 24/7', desc: 'Get a 24 hours 7 days a week Technical Support.' },
    { icon: 'shield', title: 'Privacy & Security', desc: 'With one time payments and 256-Bit encryption module. Your minimal data is safe.' },
    { icon: 'tv', title: 'DIY Installations', desc: 'No need "Tech Savvy". You just download the app on your TV and you could tell what to do.' },
    { icon: 'tag', title: 'Best Pricing Plans', desc: 'You will not find a second place to save the money with such Quality Standards.' },
];

const benefitsDefaultStats = [
    { target: 5, displayValue: '5+', label: 'YEARS OF EXPERIENCE' },
    { target: 100, displayValue: '100GB', label: 'BANDWIDTH CAPACITY' },
    { target: 1000, displayValue: '1K', label: 'TV CHANNELS' },
    { target: 99, displayValue: '99%', label: 'UPTIME GUARANTEE' },
    { target: 50000, displayValue: '50K+', label: 'SATISFIED CLIENTS' },
];

const faqDefaultItems = [
    { q: 'What Devices Are Supported for Vbox TV?', a: 'Smart TVs (Samsung, LG, etc.), Streaming Devices (Firestick, Roku, Chromecast, NVIDIA Shield), Mobile Devices (Android, iOS), Computers (Windows, Mac), Gaming Consoles (PlayStation, Xbox).' },
    { q: 'Do I Need Technical Skills to Set Up IPTV?', a: 'No. Our IPTV service is designed to be user-friendly. You can download the app on your TV and follow simple on-screen steps. We also provide step-by-step guides and support if you need help.' },
    { q: 'How Can I Get Technical Support for IPTV?', a: 'We offer 24/7 technical support. You can reach us via phone, email, or live chat. Our team is ready to help with setup, troubleshooting, and any questions about your service.' },
    { q: 'What Channels Are Included in Your IPTV Service?', a: 'Our service includes 1000+ channels in FHD, including local news, sports, entertainment, and international content. You also get access to thousands of movies and VOD titles.' },
    { q: 'Can I Watch Live Sports on IPTV?', a: 'Yes. We include popular sports channels and PPV events so you can watch live sports, matches, and major tournaments in high quality.' },
];

const pricingPlanDefaultCards = [
    {
        badge: 'Any Device',
        planTitle: '3 Months',
        planSubtitle: 'No Auto-renew.',
        deviceImage: '/images/pricing-device-1.jpg',
        backgroundImage: '/images/person.png',
        features: ['Live TV and EPG Guide', 'Movies and VOD Shows', 'Compatible with all devices', 'Anti-Freeze Technology', 'PPV and Sports Events'],
        buttonText: 'Contact Us',
        buttonUrl: '/contact',
    },
    {
        badge: 'Any Device',
        planTitle: '6 Months',
        planSubtitle: 'No Auto-renew.',
        deviceImage: '/images/pricing-device-2.jpg',
        backgroundImage: '/images/person.png',
        features: ['Live TV and EPG Guide', 'Movies and VOD Shows', 'Compatible with all devices', 'Anti-Freeze Technology', 'PPV and Sports Events'],
        buttonText: 'Contact Us',
        buttonUrl: '/contact',
    },
    {
        badge: 'Any Device',
        planTitle: '12 Months',
        planSubtitle: 'No Auto-renew.',
        deviceImage: '/images/pricing-device-3.jpg',
        backgroundImage: '/images/person.png',
        features: ['Live TV and EPG Guide', 'Movies and VOD Shows', 'Compatible with all devices', 'Anti-Freeze Technology', 'PPV and Sports Events'],
        buttonText: 'Contact Us',
        buttonUrl: '/contact',
    },
    {
        badge: 'Any Device',
        planTitle: '15 Months',
        planSubtitle: 'No Auto-renew.',
        deviceImage: '/images/pricing-device-4.jpg',
        backgroundImage: '/images/person.png',
        features: ['Live TV and EPG Guide', 'Movies and VOD Shows', 'Compatible with all devices', 'Anti-Freeze Technology', 'PPV and Sports Events'],
        buttonText: 'Contact Us',
        buttonUrl: '/contact',
    },
];

const deviceLogoDefaultItems = [
    { src: '/images/android.png', alt: 'Android' },
    { src: '/images/windows.png', alt: 'Windows' },
    { src: '/images/ios.png', alt: 'iOS' },
    { src: '/images/mac.png', alt: 'macOS' },
    { src: '/images/smarttv.png', alt: 'Smart TV' },
    { src: '/images/linux.png', alt: 'Linux' },
    { src: '/images/web-os.png', alt: 'LG webOS' },
];

function getSectionLabel(key) {
    return sectionKeyLabels[key] || key.replace(/_/g, ' ');
}

export default function PagesEdit({ page }) {
    const { settings = {} } = usePage().props;
    const [editingSection, setEditingSection] = useState(null);
    const sections = page?.sections ?? [];
    const visibleSections = useMemo(() => sections, [sections]);

    useEffect(() => {
        const hash = window.location.hash || '';
        const match = hash.match(/^#section-(\d+)$/);
        if (!match) return;
        const sectionId = Number(match[1]);
        if (visibleSections.some((s) => Number(s.id) === sectionId)) {
            setEditingSection(sectionId);
        }
    }, [page?.id]);

    useEffect(() => {
        if (editingSection) {
            window.history.replaceState(null, '', `#section-${editingSection}`);
        } else if (window.location.hash.startsWith('#section-')) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
    }, [editingSection]);

    return (
        <AdminLayout>
            <Head title={`Edit: ${page?.title}`} />
            <div className="mx-auto max-w-6xl space-y-8">
                {/* Hero header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-8 shadow-[0_20px_50px_rgba(15,23,42,0.4)] md:px-8 md:py-10">
                    <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-vbox-red to-amber-400 text-white shadow-lg ring-2 ring-white/10">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Edit content</p>
                                <h1 className="text-xl font-bold text-white md:text-2xl">Edit page content</h1>
                                <p className="mt-0.5 text-sm text-slate-200/90">{page?.title}</p>
                            </div>
                        </div>
                        <Link
                            href="/admin/pages"
                            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                        >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to pages
                        </Link>
                    </div>
                    <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute left-0 bottom-0 h-24 w-48 -translate-x-10 bg-vbox-red/20 blur-3xl" />
                </div>

                {/* Info callout */}
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm md:px-5 md:py-4">
                    <p className="text-sm text-slate-600">
                        <span className="font-medium text-slate-800">Changes made here will appear on the live site.</span>
                        {' '}Use the simple text and image fields below to update each section. You don&apos;t need any coding knowledge – just type the wording you want visitors to see and choose the image you&apos;d like to show.
                    </p>
                </div>

                {/* Section count badge */}
                {visibleSections.length > 0 && (
                    <p className="text-sm font-medium text-slate-500">
                        {visibleSections.length} section{visibleSections.length !== 1 ? 's' : ''} available
                    </p>
                )}

                {/* Section cards */}
                <div className="space-y-4">
                    {visibleSections.map((section, index) => (
                        <SectionCard
                            key={section.id}
                            section={section}
                            page={page}
                            settings={settings}
                            index={index}
                            editingSection={editingSection}
                            setEditingSection={setEditingSection}
                        />
                    ))}
                </div>

                {visibleSections.length === 0 && (
                    <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 px-6 py-16 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-200 text-slate-500">
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="mt-4 text-base font-semibold text-slate-700">No sections yet</h3>
                        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                            Run the seeder to create default sections for this page: <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-xs">php artisan db:seed --class=AdminAndPagesSeeder</code>
                        </p>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}

function getInitialContentValues(section) {
    const content = section.content || {};
    const key = section.key;

    if (key === 'intro') {
        return {
            name: content.heading ?? content.name ?? '',
            headline: content.paragraph2 ?? content.headline ?? content.title ?? '',
            description: content.paragraph1 ?? content.body ?? content.subtitle ?? setupGuideDefaults.introText,
            button_text: '',
            button_url: '',
            image: content.deviceImage ?? content.image ?? setupGuideDefaults.deviceImage,
            order: section.order,
        };
    }

    if (key === 'contact_intro') {
        return {
            name: content.label ?? content.name ?? 'Contact',
            headline: content.title ?? content.headline ?? 'We always love to get in touch',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            order: section.order,
        };
    }

    if (key === 'form_intro') {
        return {
            name: content.label ?? content.name ?? 'Send us a message',
            headline: content.title ?? content.headline ?? 'We will be in touch shortly',
            description: content.description ?? content.body ?? content.subtitle ?? '',
            button_text: '',
            button_url: '',
            image: '',
            order: section.order,
        };
    }

    if (key === 'search') {
        const placeholder = content.placeholder ?? 'Search for a channel (e.g., Star Vijay, Zee Tamil)...';
        return {
            name: '',
            headline: placeholder,
            description: placeholder,
            button_text: '',
            button_url: '',
            image: '',
            order: section.order,
        };
    }

    if (key === 'mission_vision') {
        const missionPoints = Array.isArray(content.missionList) && content.missionList.length > 0
            ? content.missionList.map((line) => String(line ?? '').trim()).filter(Boolean)
            : [
                'Connect several devices at once',
                'Seamless Streaming Experience',
                'Innovation in Technology',
            ];
        const visionPoints = Array.isArray(content.visionList) && content.visionList.length > 0
            ? content.visionList.map((item) => {
                if (item && typeof item === 'object') {
                    return {
                        title: String(item.title ?? '').trim(),
                        desc: String(item.desc ?? '').trim(),
                    };
                }
                return { title: String(item ?? '').trim(), desc: '' };
            }).filter((item) => item.title !== '' || item.desc !== '')
            : [
                {
                    title: 'Global Connectivity Leader',
                    desc: 'To be recognized as a global leader in providing cutting-edge broadband and streaming services, setting the standard for connectivity innovation.',
                },
            ];
        return {
            name: content.name ?? '',
            headline: content.missionTitle ?? content.headline ?? content.title ?? '',
            description: content.visionTitle ?? content.body ?? content.subtitle ?? '',
            button_text: content.ctaText ?? content.linkText ?? '',
            button_url: content.ctaUrl ?? content.linkUrl ?? '',
            mission_points: JSON.stringify(missionPoints),
            vision_points: JSON.stringify(visionPoints),
            image: content.missionImage ?? content.image ?? '',
            secondary_image: content.visionImage ?? content.secondary_image ?? '',
            order: section.order,
        };
    }

    if (key === 'brand_carousel') {
        const images = Array.isArray(content.images)
            ? content.images.map((src) => String(src ?? '').trim()).filter(Boolean)
            : [];
        return {
            name: content.name ?? '',
            headline: '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            brand_images: JSON.stringify(images),
            order: section.order,
        };
    }

    if (key === 'faq') {
        const items = Array.isArray(content.items) && content.items.length > 0 ? content.items : faqDefaultItems;
        const faqImage = String(content.image ?? '').trim() || '/images/faq.png';
        return {
            name: content.label ?? content.name ?? 'FAQ',
            headline: content.title ?? content.headline ?? 'Find what you want to know',
            description: '',
            button_text: '',
            button_url: '',
            image: faqImage,
            faq_items: JSON.stringify(items),
            order: section.order,
        };
    }

    if (key === 'sidebar') {
        const categories = content.categories ?? [];
        return {
            name: content.name ?? '',
            headline: content.brandSubtitle ?? '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            sidebar_categories: JSON.stringify(Array.isArray(categories) ? categories : []),
            order: section.order,
        };
    }

    if (key === 'header') {
        return {
            name: content.sidebarTopTitle ?? content.brandSubtitle ?? content.name ?? '',
            headline: content.mainTitle ?? content.titleLine1 ?? content.title ?? '',
            description: content.subtitle ?? '',
            button_text: '',
            button_url: '',
            image: '',
            order: section.order,
        };
    }

    if (key === 'coverages') {
        const cards = content.cards ?? [];
        return {
            name: content.name ?? '',
            headline: content.title ?? '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            coverages_cards: JSON.stringify(Array.isArray(cards) ? cards : []),
            order: section.order,
        };
    }

    if (key === 'services_intro') {
        const cards = Array.isArray(content.cards) && content.cards.length > 0 ? content.cards : servicesIntroDefaultCards;
        return {
            name: content.name ?? '',
            headline: content.title ?? '',
            description: content.label ?? '',
            button_text: '',
            button_url: '',
            image: '',
            services_intro_cards: JSON.stringify(cards),
            order: section.order,
        };
    }

    if (key === 'who_we_are') {
        const list = Array.isArray(content.list) ? content.list : [];
        return {
            name: content.label ?? content.name ?? '',
            headline: content.title ?? content.headline ?? '',
            description: content.body ?? content.subtitle ?? '',
            button_text: content.ctaText ?? content.linkText ?? '',
            button_url: content.ctaUrl ?? content.linkUrl ?? '',
            image: content.image1 ?? content.image2 ?? content.image ?? '',
            who_we_are_image2: content.image2 ?? '',
            secondary_image: content.image3 ?? '',
            who_we_are_list: list.map((line) => String(line ?? '').trim()).filter(Boolean).join('\n'),
            order: section.order,
        };
    }

    if (key === 'device_logos') {
        const logos = Array.isArray(content.logos) && content.logos.length > 0 ? content.logos : deviceLogoDefaultItems;
        return {
            name: content.name ?? '',
            headline: '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            device_logos: JSON.stringify(logos),
            order: section.order,
        };
    }

    if (key === 'pricing_plans') {
        const cards = Array.isArray(content.cards) && content.cards.length > 0 ? content.cards : pricingPlanDefaultCards;
        return {
            name: content.name ?? '',
            headline: content.title ?? '',
            description: content.label ?? '',
            button_text: '',
            button_url: '',
            image: '',
            pricing_cards: JSON.stringify(cards),
            order: section.order,
        };
    }

    if (key === 'our_content') {
        const list = Array.isArray(content.list) ? content.list : [];
        const fallbackParagraph2 = 'Watch exclusive sports channels every week. Get top-rated TV customer service. Bundle your favorite services.';
        return {
            name: content.label ?? content.name ?? '',
            headline: content.title ?? content.headline ?? '',
            description: content.body ?? content.description ?? '',
            button_text: content.ctaText ?? content.linkText ?? '',
            button_url: content.ctaUrl ?? content.linkUrl ?? '',
            image: content.image ?? '',
            our_content_paragraph2: content.paragraph2 ?? content.subtitle ?? fallbackParagraph2,
            our_content_list: (list.length > 0 ? list : ['500 indian channels 4K', '500K new and old movies'])
                .map((line) => String(line ?? '').trim())
                .filter(Boolean)
                .join('\n'),
            order: section.order,
        };
    }

    if (key === 'powering_daily_life') {
        const list = Array.isArray(content.list) ? content.list : [];
        const sidebarItems = Array.isArray(content.sidebarItems) ? content.sidebarItems : [];
        return {
            name: content.label ?? content.name ?? 'POWERING DAILY LIFE',
            headline: content.title ?? content.headline ?? 'Do More Of What You Love Every Day',
            description: '',
            button_text: content.ctaText ?? content.linkText ?? 'Shop Internet Plans',
            button_url: content.ctaUrl ?? content.linkUrl ?? '/channel-list',
            image: content.image ?? '/images/about.png',
            powering_daily_life_heading: content.heading ?? 'Save On Internet With Mobile',
            powering_daily_life_body: content.body ?? content.description ?? "WFH life gets easier from the company that has America's fastest download speeds on a fiber-powered network.",
            powering_daily_life_list: (list.length > 0 ? list : ['Connect several devices at once', 'Gig download speeds available everywhere', 'Wall-to-wall wifi connection'])
                .map((line) => String(line ?? '').trim())
                .filter(Boolean)
                .join('\n'),
            powering_daily_life_sidebar_items: (sidebarItems.length > 0 ? sidebarItems : ['Zoom Through The Day', 'Game Your System', 'Stream Your Fave Flicks'])
                .map((line) => String(line ?? '').trim())
                .filter(Boolean)
                .join('\n'),
            powering_daily_life_price_label: content.priceLabel ?? 'Affordable Home Packages',
            powering_daily_life_price_sub_label: content.priceSubLabel ?? 'Starting At',
            powering_daily_life_price_amount: content.priceAmount ?? '$84.00',
            order: section.order,
        };
    }

    if (key === 'steps') {
        const items = Array.isArray(content.items) && content.items.length > 0 ? content.items : setupGuideDefaults.stepItems;
        return {
            name: content.name ?? '',
            headline: '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            steps_items: JSON.stringify(items),
            order: section.order,
        };
    }

    if (key === 'android_section') {
        const steps = Array.isArray(content.steps) && content.steps.length > 0
            ? content.steps.map((step) => String(step ?? '').trim()).filter(Boolean)
            : setupGuideDefaults.androidSectionSteps;
        return {
            name: content.name ?? '',
            headline: '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            android_title: content.title ?? setupGuideDefaults.androidSectionTitle,
            android_steps: JSON.stringify(steps),
            android_download_url: content.downloadUrl ?? '',
            order: section.order,
        };
    }

    if (key === 'contact_cards') {
        const cards = content.cards ?? [];
        return {
            name: '',
            headline: '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            contact_cards: JSON.stringify(Array.isArray(cards) ? cards : []),
            order: section.order,
        };
    }

    if (key === 'map_embed') {
        return {
            name: '',
            headline: '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            map_embed_src: content.src ?? '',
            order: section.order,
        };
    }

    if (key === 'hero') {
        return {
            name: content.name ?? '',
            headline: content.title ?? content.headline ?? '',
            description: content.subtitle ?? content.body ?? '',
            button_text: '',
            button_url: '',
            image: content.image ?? '',
            order: section.order,
        };
    }

    if (key === 'hero_marquee_images') {
        return {
            name: content.name ?? '',
            headline: '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            hero_marquee_images: heroMarqueeToFormJson(content),
            order: section.order,
        };
    }

    if (key === 'enjoy') {
        const images = Array.isArray(content.images) ? content.images : [];
        return {
            name: content.label ?? content.name ?? 'Enjoy Your Time',
            headline: content.title ?? content.headline ?? 'Enjoy watching now Movies, Series, Shows, Serial, Anime and More',
            description: content.subtitle ?? content.description ?? 'Everything you need to enjoy your time',
            button_text: content.ctaText ?? content.linkText ?? 'Get It Now',
            button_url: content.ctaUrl ?? content.linkUrl ?? '/buy-now',
            image: '',
            enjoy_images: JSON.stringify(images),
            order: section.order,
        };
    }

    if (key === 'trial_cta') {
        return {
            name: content.label ?? content.name ?? 'TRIAL',
            headline: content.title ?? content.headline ?? "Start now. Don't hesitate to test our service",
            description: content.subtitle ?? content.description ?? 'Test account. Get full access to all channels and VOD',
            button_text: content.ctaText ?? content.linkText ?? 'Test Now Our Service',
            button_url: content.ctaUrl ?? content.linkUrl ?? '/buy-now',
            image: content.backgroundImage ?? content.image ?? '/images/services.png',
            secondary_image: content.shapeImage ?? content.secondary_image ?? '/images/shape.png',
            trial_secondary_button_text: content.secondaryCtaText ?? 'Call: +44 7473445957 For Any Enquiry',
            trial_secondary_button_url: content.secondaryCtaUrl ?? 'tel:+447473445957',
            trial_price_prefix: content.pricePrefix ?? 'free',
            trial_price_suffix: content.priceSuffix ?? '/ 1 Days',
            trial_price_note: content.priceNote ?? '1 Days Test Satisfied',
            order: section.order,
        };
    }

    if (key === 'benefits') {
        const items = Array.isArray(content.items) && content.items.length > 0 ? content.items : benefitsDefaultItems;
        return {
            name: content.label ?? content.name ?? 'Benefits',
            headline: content.title ?? content.headline ?? 'Only benefits',
            description: content.subtitle ?? content.description ?? '',
            button_text: '',
            button_url: '',
            image: content.image ?? '/images/benefits.png',
            benefit_badge_label: content.badgeLabel ?? 'Experience of',
            benefit_badge_value: content.badgeValue ?? '10 Yrs',
            benefits_items: JSON.stringify(items),
            order: section.order,
        };
    }

    if (key === 'benefits_stats') {
        const stats = Array.isArray(content.stats) && content.stats.length > 0
            ? content.stats.map((item) => ({
                target: Number(item?.target ?? 0),
                displayValue: String(item?.displayValue ?? item?.display_value ?? ''),
                label: String(item?.label ?? ''),
            }))
            : benefitsDefaultStats;
        return {
            name: '',
            headline: '',
            description: '',
            button_text: '',
            button_url: '',
            image: '',
            benefits_stats_items: JSON.stringify(stats),
            order: section.order,
        };
    }

    if (key === 'blog_header') {
        return {
            name: content.label ?? content.name ?? 'Blog',
            headline: content.title ?? content.headline ?? 'Our Latest Articles To Show',
            description: '',
            button_text: content.linkText ?? content.ctaText ?? 'View All Articles',
            button_url: content.linkUrl ?? content.ctaUrl ?? '/blog',
            image: '',
            order: section.order,
        };
    }

    return {
        name: content.name ?? '',
        headline: content.headline ?? content.title ?? '',
        description: content.body ?? content.subtitle ?? '',
        button_text: content.ctaText ?? content.linkText ?? '',
        button_url: content.ctaUrl ?? content.linkUrl ?? '',
        image: content.image ?? '',
        secondary_image: '',
        order: section.order,
    };
}

function SectionCard({ section, page, settings, index, editingSection, setEditingSection }) {
    const isEditing = editingSection === section.id;
    const content = section.content || {};
    const isChannelSidebar = page?.slug === 'channel-list' && section.key === 'sidebar';
    const isSetupGuideIntro = page?.slug === 'setup-guide' && section.key === 'intro';
    const isSetupGuideHero = page?.slug === 'setup-guide' && section.key === 'hero';
    const isAboutUsHero = page?.slug === 'about-us' && section.key === 'hero';
    const isWelcomeWhoWeAre = page?.slug === 'welcome' && section.key === 'who_we_are';
    const isWelcomeTrialCta = page?.slug === 'welcome' && section.key === 'trial_cta';
    const isMissionVision = section.key === 'mission_vision';
    const isAboutUsEnjoy = page?.slug === 'about-us' && section.key === 'enjoy';
    const baseInitial = getInitialContentValues(section);
    const setupGuideIntroSection = page?.sections?.find((s) => s.key === 'intro');
    const setupGuideIntroContent = setupGuideIntroSection?.content ?? {};
    const headerSection = page?.sections?.find((s) => s.key === 'header');
    const sidebarSection = page?.sections?.find((s) => s.key === 'sidebar');
    const sidebarTopFallback =
        sidebarSection?.content?.brandSubtitle ??
        headerSection?.content?.sidebarTopTitle ??
        headerSection?.content?.brandSubtitle ??
        '';
    const headerTopTitleFromContent = content?.sidebarTopTitle ?? '';
    const resolvedSidebarTopTitle = (headerTopTitleFromContent || sidebarTopFallback || '').trim();
    const initial = isChannelSidebar
        ? {
            ...baseInitial,
            headline: baseInitial.headline || sidebarTopFallback || '',
            channel_items: JSON.stringify(content.channels ?? []),
        }
        : isSetupGuideHero
            ? {
                ...baseInitial,
                headline: content.title ?? baseInitial.headline ?? '',
                description: content.paragraph1 ?? setupGuideIntroContent.paragraph1 ?? baseInitial.description ?? setupGuideDefaults.introText,
                image: content.deviceImage ?? setupGuideIntroContent.deviceImage ?? baseInitial.image ?? setupGuideDefaults.deviceImage,
            }
        : isWelcomeWhoWeAre
            ? {
                ...baseInitial,
                image: content.image2 ?? baseInitial.image ?? '',
                secondary_image: content.image3 ?? baseInitial.secondary_image ?? '',
            }
        : isAboutUsEnjoy
            ? {
                ...baseInitial,
                name: content.label ?? content.name ?? 'ENJOY',
                headline: content.title ?? content.headline ?? 'Enjoy sports, movies, TV shows\n& more',
                description: content.body ?? content.subtitle ?? content.description ?? '',
                image: content.image ?? '/images/enjoy.png',
                enjoy_body: content.body ?? content.subtitle ?? content.description ?? '',
                enjoy_promo_text: content.promoText ?? '',
                enjoy_price_box_label: content.priceBoxLabel ?? 'STARTING FROM',
                enjoy_price_amount: content.priceAmount ?? '$49.99',
                enjoy_price_label: content.priceLabel ?? '/month',
                enjoy_prepaid_title: content.prepaidTitle ?? 'Nestor prepaid internet',
                enjoy_prepaid_subtitle: content.prepaidSubtitle ?? 'Only pay for the internet you need',
                enjoy_prepaid_link_text: content.prepaidLinkText ?? 'Learn More',
                enjoy_prepaid_link_url: content.prepaidLinkUrl ?? '/contact',
                button_text: content.ctaText ?? content.linkText ?? 'View All Pricing Plan',
                button_url: content.ctaUrl ?? content.linkUrl ?? '/buy-now',
            }
        : (page?.slug === 'channel-list' && section.key === 'header' && !baseInitial.name)
            ? { ...baseInitial, name: sidebarTopFallback }
            : baseInitial;
    const { data, setData, put, processing } = useForm(initial);
    const imageInitial = section.key === 'brand_carousel'
        ? (content.images?.[0] ?? content.image ?? '')
        : isWelcomeTrialCta
            ? (content.backgroundImage ?? content.image ?? '')
        : isSetupGuideHero
            ? (content.deviceImage ?? setupGuideIntroContent.deviceImage ?? content.image ?? setupGuideDefaults.deviceImage)
        : isWelcomeWhoWeAre
            ? (content.image2 ?? content.image ?? content.image1 ?? '')
        : (content.missionImage ?? content.visionImage ?? content.image ?? content.image1 ?? '');
    const [uploadingImage, setUploadingImage] = useState(false);
    const [uploadingPricingCardImage, setUploadingPricingCardImage] = useState(null);
    const [uploadingEnjoyCardIndex, setUploadingEnjoyCardIndex] = useState(null);
    const [imagePreview, setImagePreview] = useState(imageInitial);
    const [benefitsPreviewError, setBenefitsPreviewError] = useState(false);
    const [secondaryImagePreview, setSecondaryImagePreview] = useState(
        isWelcomeWhoWeAre
            ? (content.image3 ?? '')
            : isWelcomeTrialCta
                ? (content.shapeImage ?? content.secondary_image ?? '')
            : isMissionVision
                ? (content.visionImage ?? content.secondary_image ?? '')
                : (content.image3 ?? '')
    );
    const [sidebarMenuInput, setSidebarMenuInput] = useState('');
    const [sidebarEditIndex, setSidebarEditIndex] = useState(null);
    const [channelNameInput, setChannelNameInput] = useState('');
    const [channelImageInput, setChannelImageInput] = useState('');
    const [channelCategoryInput, setChannelCategoryInput] = useState('');
    const [channelPopularInput, setChannelPopularInput] = useState(false);
    const [channelBadgeInput, setChannelBadgeInput] = useState('');
    const [channelEditIndex, setChannelEditIndex] = useState(null);
    const [activePricingCard, setActivePricingCard] = useState(0);

    const [uploadingHeroSlot, setUploadingHeroSlot] = useState(null);
    const [savingHeroSlot, setSavingHeroSlot] = useState(null);
    const [heroMarqueeNotice, setHeroMarqueeNotice] = useState('');

    useEffect(() => {
        if (section.key !== 'benefits') return;
        setBenefitsPreviewError(false);
    }, [section.key, imagePreview, data.image]);

    useEffect(() => {
        if (page?.slug !== 'channel-list' || section.key !== 'header') return;
        if (!resolvedSidebarTopTitle) return;
        if ((data.name || '').trim()) return;
        setData('name', resolvedSidebarTopTitle);
    }, [page?.slug, section.key, resolvedSidebarTopTitle]);

    useEffect(() => {
        if (!isChannelSidebar) return;
        if (!resolvedSidebarTopTitle) return;
        if ((data.headline || '').trim()) return;
        setData('headline', resolvedSidebarTopTitle);
    }, [isChannelSidebar, resolvedSidebarTopTitle]);

    const heroMarquee =
        section.key === 'hero_marquee_images'
            ? parseHeroMarqueeForm(data.hero_marquee_images)
            : null;

    const applyHeroMarqueeRows = (rows) => {
        setData('hero_marquee_images', JSON.stringify(rows));
    };

    const removeHeroMarqueeImage = async (rowKey, index) => {
        const slotId = `${rowKey}-${index}`;
        setSavingHeroSlot(slotId);
        setHeroMarqueeNotice('');

        try {
            const res = await fetch(
                `/admin/pages/${section.page_id}/sections/${section.id}/hero-marquee/remove`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        'X-XSRF-TOKEN': getCsrfToken(),
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    credentials: 'include',
                    body: JSON.stringify({ row: rowKey, index }),
                }
            );

            if (!res.ok) {
                let serverMessage = '';
                try {
                    const errJson = await res.json();
                    serverMessage = errJson?.message || '';
                } catch {
                    serverMessage = '';
                }
                throw new Error(serverMessage || `Remove failed (${res.status})`);
            }

            const json = await res.json();
            if (json.rows) {
                applyHeroMarqueeRows(json.rows);
                setHeroMarqueeNotice('Removed — saved to database & live site');
                window.setTimeout(() => setHeroMarqueeNotice(''), 2500);
            }
        } catch (err) {
            setHeroMarqueeNotice(err?.message || 'Remove failed. Try again.');
        } finally {
            setSavingHeroSlot(null);
        }
    };

    const handleHeroMarqueeImageUpload = (rowKey, index) => async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const slotId = `${rowKey}-${index}`;
        setUploadingHeroSlot(slotId);
        setHeroMarqueeNotice('');

        const formData = new FormData();
        formData.append('image', file);
        formData.append('row', rowKey);
        formData.append('index', String(index));

        try {
            const res = await fetch(
                `/admin/pages/${section.page_id}/sections/${section.id}/hero-marquee/upload`,
                {
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'application/json',
                        'X-XSRF-TOKEN': getCsrfToken(),
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                    credentials: 'include',
                }
            );

            if (!res.ok) {
                let serverMessage = '';
                try {
                    const errJson = await res.json();
                    serverMessage = errJson?.message || '';
                } catch {
                    serverMessage = '';
                }
                throw new Error(serverMessage || `Upload failed (${res.status})`);
            }

            const json = await res.json();
            if (json.rows) {
                applyHeroMarqueeRows(json.rows);
                setHeroMarqueeNotice('Uploaded — saved to database & live site');
                window.setTimeout(() => setHeroMarqueeNotice(''), 2500);
            }
        } catch (err) {
            setHeroMarqueeNotice(err?.message || 'Upload failed. Try again.');
        } finally {
            setUploadingHeroSlot(null);
            e.target.value = '';
        }
    };

    const handleSave = (e) => {
        e.preventDefault();
        put(`/admin/pages/${section.page_id}/sections/${section.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                if (!isChannelSidebar) {
                    setEditingSection(null);
                }
            },
        });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    if (section.key === 'brand_carousel') {
                        const current = (() => {
                            try {
                                const list = JSON.parse(data.brand_images || '[]');
                                return Array.isArray(list) ? list.map((src) => String(src ?? '').trim()).filter(Boolean) : [];
                            } catch {
                                return [];
                            }
                        })();
                        setData('brand_images', JSON.stringify([...current, json.path]));
                    } else {
                        setData('image', json.path);
                        setImagePreview(json.path);
                    }
                }
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    const handleSecondaryImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    setData('secondary_image', json.path);
                    setSecondaryImagePreview(json.path);
                }
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    const handleWhoWeAreImageUpload = (field) => (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    setData(field, json.path);
                    if (field === 'image') {
                        setImagePreview(json.path);
                    }
                    if (field === 'secondary_image') {
                        setSecondaryImagePreview(json.path);
                    }
                }
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    const isBuyNowHero = page?.slug === 'buy-now' && section.key === 'hero';
    const isWhoWeAre = section.key === 'who_we_are';
    const isPoweringDailyLife = section.key === 'powering_daily_life';

    const missionPoints = isMissionVision
        ? (() => {
            try {
                const list = JSON.parse(data.mission_points || '[]');
                return Array.isArray(list) ? list.map((line) => String(line ?? '')) : [];
            } catch {
                return [];
            }
        })()
        : [];

    const visionPoints = isMissionVision
        ? (() => {
            try {
                const list = JSON.parse(data.vision_points || '[]');
                if (!Array.isArray(list)) return [];
                return list.map((item) => ({
                    title: String(item?.title ?? ''),
                    desc: String(item?.desc ?? ''),
                }));
            } catch {
                return [];
            }
        })()
        : [];

    const setMissionPoint = (index, value) => {
        const list = [...missionPoints];
        list[index] = value;
        setData('mission_points', JSON.stringify(list));
    };

    const addMissionPoint = () => {
        setData('mission_points', JSON.stringify([...missionPoints, '']));
    };

    const removeMissionPoint = (indexToRemove) => {
        setData('mission_points', JSON.stringify(missionPoints.filter((_, i) => i !== indexToRemove)));
    };

    const setVisionPoint = (index, field, value) => {
        const list = [...visionPoints];
        if (!list[index]) list[index] = { title: '', desc: '' };
        list[index] = { ...list[index], [field]: value };
        setData('vision_points', JSON.stringify(list));
    };

    const addVisionPoint = () => {
        setData('vision_points', JSON.stringify([...visionPoints, { title: '', desc: '' }]));
    };

    const removeVisionPoint = (indexToRemove) => {
        setData('vision_points', JSON.stringify(visionPoints.filter((_, i) => i !== indexToRemove)));
    };

    const brandImages = section.key === 'brand_carousel'
        ? (() => {
            try {
                const list = JSON.parse(data.brand_images || '[]');
                return Array.isArray(list)
                    ? list.map((src) => String(src ?? '').trim()).filter(Boolean)
                    : [];
            } catch {
                return [];
            }
        })()
        : [];

    const setBrandImages = (list) => {
        setData('brand_images', JSON.stringify((Array.isArray(list) ? list : []).map((src) => String(src ?? '').trim()).filter(Boolean)));
    };

    const removeBrandImage = (indexToRemove) => {
        setBrandImages(brandImages.filter((_, i) => i !== indexToRemove));
    };

    const enjoyImages = section.key === 'enjoy'
        ? (() => {
            try {
                const list = JSON.parse(data.enjoy_images || '[]');
                return Array.isArray(list)
                    ? list.map((img) => String(img ?? '').trim()).slice(0, 12)
                    : [];
            } catch {
                return [];
            }
        })()
        : [];

    const setEnjoyImages = (list) => {
        setData('enjoy_images', JSON.stringify((Array.isArray(list) ? list : []).slice(0, 12)));
    };

    const removeEnjoyImage = (indexToRemove) => {
        const list = enjoyImages.filter((_, i) => i !== indexToRemove);
        setEnjoyImages(list);
    };

    const addEnjoyImageCard = () => {
        if (enjoyImages.length >= 12) return;
        setEnjoyImages([...enjoyImages, '']);
    };

    const setEnjoyImageAt = (index, path) => {
        const list = [...enjoyImages];
        while (list.length <= index) {
            list.push('');
        }
        list[index] = String(path ?? '').trim();
        setEnjoyImages(list);
    };

    const handleEnjoyImageUpload = (index) => (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingEnjoyCardIndex(index);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    setEnjoyImageAt(index, json.path);
                }
            })
            .finally(() => setUploadingEnjoyCardIndex(null));
        e.target.value = '';
    };

    const faqItems = section.key === 'faq'
        ? (() => {
            try {
                const list = JSON.parse(data.faq_items || '[]');
                if (Array.isArray(list) && list.length > 0) return list;
                return faqDefaultItems;
            } catch {
                return faqDefaultItems;
            }
        })()
        : [];
    const faqPreviewImage = (imagePreview || String(data.image ?? '').trim() || '/images/faq.png');

    const setFaqItem = (index, field, value) => {
        const list = [...faqItems];
        if (!list[index]) list[index] = { q: '', a: '' };
        list[index] = { ...list[index], [field]: value };
        setData('faq_items', JSON.stringify(list));
    };

    const addFaqItem = () => {
        setData('faq_items', JSON.stringify([...faqItems, { q: '', a: '' }]));
    };

    const removeFaqItem = (indexToRemove) => {
        const list = faqItems.filter((_, i) => i !== indexToRemove);
        setData('faq_items', JSON.stringify(list));
    };

    const benefitsItems = section.key === 'benefits'
        ? (() => {
            try {
                const list = JSON.parse(data.benefits_items || '[]');
                if (Array.isArray(list) && list.length > 0) return list;
                return benefitsDefaultItems;
            } catch {
                return benefitsDefaultItems;
            }
        })()
        : [];

    const benefitsStatsItems = section.key === 'benefits_stats'
        ? (() => {
            try {
                const list = JSON.parse(data.benefits_stats_items || '[]');
                if (Array.isArray(list) && list.length > 0) return list;
                return benefitsDefaultStats;
            } catch {
                return benefitsDefaultStats;
            }
        })()
        : [];

    const coverageCards = section.key === 'coverages'
        ? (() => {
            try {
                const list = JSON.parse(data.coverages_cards || '[]');
                return Array.isArray(list) ? list : [];
            } catch {
                return [];
            }
        })()
        : [];

    const contactCards = section.key === 'contact_cards'
        ? (() => {
            try {
                const list = JSON.parse(data.contact_cards || '[]');
                if (!Array.isArray(list)) return [];
                const email = (settings?.site_email || '').trim();
                return list.map((card) => {
                    if (!card || typeof card !== 'object') return card;
                    const type = card.type ?? '';
                    const lines = Array.isArray(card.lines) ? card.lines : [];
                    if (type === 'mail' && lines.length === 0 && email !== '') {
                        return { ...card, lines: [email, email] };
                    }
                    return card;
                });
            } catch {
                return [];
            }
        })()
        : [];

    const stepCards = section.key === 'steps'
        ? (() => {
            try {
                const list = JSON.parse(data.steps_items || '[]');
                if (Array.isArray(list) && list.length > 0) return list;
                return setupGuideDefaults.stepItems;
            } catch {
                return setupGuideDefaults.stepItems;
            }
        })()
        : [];

    const servicesIntroCards = section.key === 'services_intro'
        ? (() => {
            try {
                const list = JSON.parse(data.services_intro_cards || '[]');
                if (Array.isArray(list) && list.length > 0) return list;
                return servicesIntroDefaultCards;
            } catch {
                return servicesIntroDefaultCards;
            }
        })()
        : [];

    const deviceLogos = section.key === 'device_logos'
        ? (() => {
            try {
                const list = JSON.parse(data.device_logos || '[]');
                if (Array.isArray(list) && list.length > 0) return list;
                return deviceLogoDefaultItems;
            } catch {
                return deviceLogoDefaultItems;
            }
        })()
        : [];

    const pricingCards = section.key === 'pricing_plans'
        ? (() => {
            const ensureFour = (list) => Array.from({ length: 4 }, (_, index) => list[index] ?? pricingPlanDefaultCards[index]);
            try {
                const list = JSON.parse(data.pricing_cards || '[]');
                if (Array.isArray(list) && list.length > 0) return ensureFour(list);
                return ensureFour(pricingPlanDefaultCards);
            } catch {
                return ensureFour(pricingPlanDefaultCards);
            }
        })()
        : [];

    const androidSteps = section.key === 'android_section'
        ? (() => {
            try {
                const list = JSON.parse(data.android_steps || '[]');
                if (Array.isArray(list) && list.length > 0) {
                    return list.map((step) => String(step ?? ''));
                }
                return [...setupGuideDefaults.androidSectionSteps];
            } catch {
                return [...setupGuideDefaults.androidSectionSteps];
            }
        })()
        : [];

    const setCoverageCard = (index, field, value) => {
        const list = [...coverageCards];
        if (!list[index]) {
            list[index] = { image: '', title: '', link: '#' };
        }
        list[index] = { ...list[index], [field]: value };
        setData('coverages_cards', JSON.stringify(list));
    };

    const setBenefitsItem = (index, field, value) => {
        const list = [...benefitsItems];
        if (!list[index]) {
            list[index] = { icon: 'satellite', title: '', desc: '' };
        }
        list[index] = { ...list[index], [field]: value };
        setData('benefits_items', JSON.stringify(list));
    };

    const addBenefitsItem = () => {
        setData('benefits_items', JSON.stringify([...benefitsItems, { icon: 'satellite', title: '', desc: '' }]));
    };

    const removeBenefitsItem = (indexToRemove) => {
        const list = benefitsItems.filter((_, i) => i !== indexToRemove);
        setData('benefits_items', JSON.stringify(list));
    };

    const setBenefitsStatItem = (index, field, value) => {
        const list = [...benefitsStatsItems];
        if (!list[index]) {
            list[index] = { target: 0, displayValue: '', label: '' };
        }
        list[index] = {
            ...list[index],
            [field]: field === 'target' ? Number(value) : value,
        };
        setData('benefits_stats_items', JSON.stringify(list));
    };

    const addBenefitsStatItem = () => {
        setData('benefits_stats_items', JSON.stringify([...benefitsStatsItems, { target: 0, displayValue: '', label: '' }]));
    };

    const removeBenefitsStatItem = (indexToRemove) => {
        const list = benefitsStatsItems.filter((_, i) => i !== indexToRemove);
        setData('benefits_stats_items', JSON.stringify(list));
    };

    const addCoverageCard = () => {
        setData('coverages_cards', JSON.stringify([...coverageCards, { image: '', title: '', link: '#' }]));
    };

    const removeCoverageCard = (indexToRemove) => {
        const list = coverageCards.filter((_, i) => i !== indexToRemove);
        setData('coverages_cards', JSON.stringify(list));
    };

    const setStepCard = (index, field, value) => {
        const list = [...stepCards];
        if (!list[index]) {
            list[index] = { image: '', title: '', description: '' };
        }
        list[index] = { ...list[index], [field]: value };
        setData('steps_items', JSON.stringify(list));
    };

    const addStepCard = () => {
        setData('steps_items', JSON.stringify([...stepCards, { image: '', title: '', description: '' }]));
    };

    const removeStepCard = (indexToRemove) => {
        const list = stepCards.filter((_, i) => i !== indexToRemove);
        setData('steps_items', JSON.stringify(list));
    };

    const setServicesIntroCard = (index, field, value) => {
        const list = [...servicesIntroCards];
        if (!list[index]) {
            list[index] = { icon: 'live_tv', title: '', description: '', readMoreText: 'Read More', link: '/about-us' };
        }
        list[index] = { ...list[index], [field]: value };
        setData('services_intro_cards', JSON.stringify(list));
    };

    const addServicesIntroCard = () => {
        setData(
            'services_intro_cards',
            JSON.stringify([...servicesIntroCards, { icon: 'live_tv', title: '', description: '', readMoreText: 'Read More', link: '/about-us' }])
        );
    };

    const removeServicesIntroCard = (indexToRemove) => {
        const list = servicesIntroCards.filter((_, i) => i !== indexToRemove);
        setData('services_intro_cards', JSON.stringify(list));
    };

    const setDeviceLogo = (index, field, value) => {
        const list = [...deviceLogos];
        if (!list[index]) {
            list[index] = { src: '', alt: '' };
        }
        list[index] = { ...list[index], [field]: value };
        setData('device_logos', JSON.stringify(list));
    };

    const addDeviceLogo = () => {
        const json = JSON.stringify([...deviceLogos, { src: '', alt: '' }]);
        setData('device_logos', json);
        if (section.key === 'device_logos') {
            const url = `/admin/pages/${section.page_id}/sections/${section.id}`;
            const payload = { ...data, device_logos: json };
            router.put(url, payload, {
                preserveScroll: true,
            });
        }
    };

    const removeDeviceLogo = (indexToRemove) => {
        const list = deviceLogos.filter((_, i) => i !== indexToRemove);
        const json = JSON.stringify(list);
        setData('device_logos', json);
        if (section.key === 'device_logos') {
            const url = `/admin/pages/${section.page_id}/sections/${section.id}`;
            const payload = { ...data, device_logos: json };
            router.put(url, payload, {
                preserveScroll: true,
            });
        }
    };

    const setPricingCard = (index, field, value) => {
        const list = [...pricingCards];
        if (!list[index]) {
            list[index] = {
                badge: 'Any Device',
                planTitle: '',
                planSubtitle: '',
                deviceImage: '',
                backgroundImage: '',
                features: [],
                buttonText: 'Contact Us',
                buttonUrl: '/contact',
            };
        }
        list[index] = { ...list[index], [field]: value };
        setData('pricing_cards', JSON.stringify(list));
    };

    const handlePricingCardImageUpload = (index, field) => async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingPricingCardImage(`${index}-${field}`);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        try {
            const res = await fetch('/admin/upload-image', {
                method: 'POST',
                body: formData,
                headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
                credentials: 'include',
            });
            const json = await res.json();
            if (json.path) {
                setPricingCard(index, field, json.path);
            }
        } finally {
            setUploadingPricingCardImage(null);
            e.target.value = '';
        }
    };

    const setAndroidStep = (index, value) => {
        const list = [...androidSteps];
        while (list.length <= index) {
            list.push('');
        }
        list[index] = value;
        setData('android_steps', JSON.stringify(list));
    };

    const addAndroidStep = () => {
        setData('android_steps', JSON.stringify([...androidSteps, '']));
    };

    const removeAndroidStep = (indexToRemove) => {
        const list = androidSteps.filter((_, i) => i !== indexToRemove);
        setData('android_steps', JSON.stringify(list));
    };

    const setContactCard = (index, field, value) => {
        const list = [...contactCards];
        const fallbackTypes = ['location', 'phone', 'mail'];
        const defaultType = fallbackTypes[index] ?? 'location';
        if (!list[index]) {
            list[index] = { type: defaultType, title: '', lines: [] };
        }

        if (field === 'linesText') {
            // Keep raw line breaks while typing; backend sanitizes on save.
            const lines = String(value).split(/\r?\n/);
            list[index] = { ...list[index], type: list[index].type || defaultType, lines };
        } else {
            list[index] = { ...list[index], type: list[index].type || defaultType, [field]: value };
        }

        setData('contact_cards', JSON.stringify(list));
    };

    const handleCoverageImageUpload = (index) => (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    setCoverageCard(index, 'image', json.path);
                }
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    const handleStepImageUpload = (index) => (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    setStepCard(index, 'image', json.path);
                }
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    const handleDeviceLogoUpload = (index) => (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    const list = [...deviceLogos];
                    if (!list[index]) {
                        list[index] = { src: '', alt: '' };
                    }
                    list[index] = { ...list[index], src: json.path };
                    const logosJson = JSON.stringify(list);
                    setData('device_logos', logosJson);
                    if (section.key === 'device_logos') {
                        const url = `/admin/pages/${section.page_id}/sections/${section.id}`;
                        const payload = { ...data, device_logos: logosJson };
                        router.put(url, payload, {
                            preserveScroll: true,
                        });
                    }
                }
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    const channelItems = isChannelSidebar
        ? (() => {
            try {
                const list = JSON.parse(data.channel_items || '[]');
                return Array.isArray(list) ? list : [];
            } catch {
                return [];
            }
        })()
        : [];

    const sidebarCategories = isChannelSidebar
        ? (() => {
            try {
                const list = JSON.parse(data.sidebar_categories || '[]');
                return Array.isArray(list) ? list : [];
            } catch {
                return [];
            }
        })()
        : [];

    const setChannelItem = (index, field, value) => {
        const list = [...channelItems];
        if (!list[index]) {
            list[index] = { name: '', image: '', category: 'tamil', popular: false, hd: false, news: false };
        }
        list[index] = { ...list[index], [field]: value };
        setData('channel_items', JSON.stringify(list));
    };

    const addChannelItem = () => {
        setData('channel_items', JSON.stringify([...channelItems, { name: '', image: '', category: 'tamil', popular: false, hd: false, news: false }]));
    };

    const removeChannelItem = (indexToRemove) => {
        const list = channelItems.filter((_, i) => i !== indexToRemove);
        const json = JSON.stringify(list);
        setData('channel_items', json);

        if (channelEditIndex === indexToRemove) {
            setChannelNameInput('');
            setChannelImageInput('');
            setChannelCategoryInput(sidebarCategories[0]?.id ?? 'tamil');
            setChannelPopularInput(false);
            setChannelBadgeInput('');
            setChannelEditIndex(null);
        } else if (channelEditIndex != null && channelEditIndex > indexToRemove) {
            setChannelEditIndex(channelEditIndex - 1);
        }

        if (isChannelSidebar) {
            const url = `/admin/pages/${section.page_id}/sections/${section.id}`;
            const payload = { ...data, channel_items: json };
            router.put(url, payload, {
                preserveScroll: true,
            });
        }
    };

    const saveChannel = () => {
        const name = channelNameInput.trim();
        if (!name) return;
        const category = channelCategoryInput || (sidebarCategories[0]?.id ?? 'tamil');
        const imageRaw = (channelImageInput || '').trim();
        const image = (imageRaw !== '' && imageRaw.toLowerCase() !== 'null') ? imageRaw : '';
        const popular = Boolean(channelPopularInput);
        const hd = channelBadgeInput === 'hd';
        const news = channelBadgeInput === 'news';
        let newChannelItemsJson;
        if (channelEditIndex !== null) {
            const list = [...channelItems];
            list[channelEditIndex] = { ...list[channelEditIndex], name, image, category, popular, hd, news };
            newChannelItemsJson = JSON.stringify(list);
            setData('channel_items', newChannelItemsJson);
            setChannelNameInput('');
            setChannelImageInput('');
            setChannelCategoryInput(sidebarCategories[0]?.id ?? 'tamil');
            setChannelPopularInput(false);
            setChannelBadgeInput('');
            setChannelEditIndex(null);
        } else {
            const newList = [...channelItems, { name, image, category, popular, hd, news }];
            newChannelItemsJson = JSON.stringify(newList);
            setData('channel_items', newChannelItemsJson);
            setChannelNameInput('');
            setChannelImageInput('');
            setChannelCategoryInput(sidebarCategories[0]?.id ?? 'tamil');
            setChannelPopularInput(false);
            setChannelBadgeInput('');
        }
        // Send payload explicitly so the backend always receives channel_items with image (avoids React state timing)
        const url = `/admin/pages/${section.page_id}/sections/${section.id}`;
        const payload = { ...data, channel_items: newChannelItemsJson };
        router.put(url, payload, {
            preserveScroll: true,
        });
    };

    const startEditChannel = (index) => {
        const ch = channelItems[index];
        setChannelNameInput(ch?.name ?? '');
        setChannelImageInput((ch?.image != null && String(ch.image).toLowerCase() !== 'null') ? String(ch.image) : '');
        setChannelCategoryInput(ch?.category ?? sidebarCategories[0]?.id ?? 'tamil');
        setChannelPopularInput(Boolean(ch?.popular));
        setChannelBadgeInput(ch?.hd ? 'hd' : ch?.news ? 'news' : '');
        setChannelEditIndex(index);
    };

    const setSidebarCategory = (index, field, value) => {
        const list = [...sidebarCategories];
        if (!list[index]) {
            list[index] = { id: '', label: '' };
        }
        list[index] = { ...list[index], [field]: value };
        setData('sidebar_categories', JSON.stringify(list));
    };

    const addSidebarCategory = () => {
        const list = [...sidebarCategories, { id: '', label: '' }];
        setData('sidebar_categories', JSON.stringify(list));
    };

    const removeSidebarCategory = (indexToRemove) => {
        const list = sidebarCategories.filter((_, i) => i !== indexToRemove);
        const json = JSON.stringify(list);
        setData('sidebar_categories', json);
        if (sidebarEditIndex === indexToRemove) {
            setSidebarMenuInput('');
            setSidebarEditIndex(null);
        } else if (sidebarEditIndex != null && sidebarEditIndex > indexToRemove) {
            setSidebarEditIndex(sidebarEditIndex - 1);
        }

        if (isChannelSidebar) {
            const url = `/admin/pages/${section.page_id}/sections/${section.id}`;
            const payload = { ...data, sidebar_categories: json };
            router.put(url, payload, {
                preserveScroll: true,
            });
        }
    };

    const slugMenuId = (label) => {
        return String(label || '').trim().toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '') || 'menu';
    };

    const saveSidebarMenu = () => {
        const label = sidebarMenuInput.trim();
        if (!label) return;
        const id = slugMenuId(label);

        let list;
        if (sidebarEditIndex !== null) {
            list = [...sidebarCategories];
            list[sidebarEditIndex] = { ...list[sidebarEditIndex], id, label };
            setSidebarMenuInput('');
            setSidebarEditIndex(null);
        } else {
            list = [...sidebarCategories, { id, label }];
            setSidebarMenuInput('');
        }

        const json = JSON.stringify(list);
        setData('sidebar_categories', json);

        if (isChannelSidebar) {
            const url = `/admin/pages/${section.page_id}/sections/${section.id}`;
            const payload = { ...data, sidebar_categories: json };
            router.put(url, payload, {
                preserveScroll: true,
            });
        }
    };

    const startEditSidebarCategory = (index) => {
        const cat = sidebarCategories[index];
        setSidebarMenuInput(cat?.label ?? '');
        setSidebarEditIndex(index);
    };

    const handleChannelImageUpload = (index) => (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    setChannelItem(index, 'image', json.path);
                }
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    const handleChannelFormImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) setChannelImageInput(json.path);
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    const label = getSectionLabel(section.key);

    // Compact read‑only summary for collapsed cards (no raw JSON)
    const contentForSummary = section.content || {};
    const summaryTitle =
        contentForSummary.headline ||
        contentForSummary.title ||
        contentForSummary.mainTitle ||
        contentForSummary.name ||
        contentForSummary.label ||
        null;
    const summaryText =
        contentForSummary.subtitle ||
        contentForSummary.body ||
        contentForSummary.description ||
        contentForSummary.paragraph1 ||
        null;
    const skipSummaryImage = section.key === 'hero' || section.key === 'hero_marquee_images';
    const summaryImage = skipSummaryImage
        ? null
        : contentForSummary.image ||
          contentForSummary.missionImage ||
          contentForSummary.visionImage ||
          contentForSummary.deviceImage ||
          null;

    let summaryMeta = '';
    if (section.key === 'faq') {
        const items = Array.isArray(contentForSummary.items) ? contentForSummary.items : [];
        summaryMeta = items.length ? `${items.length} question${items.length !== 1 ? 's' : ''}` : '';
    } else if (section.key === 'services_intro') {
        const cards = Array.isArray(contentForSummary.cards) ? contentForSummary.cards : [];
        summaryMeta = cards.length ? `${cards.length} card${cards.length !== 1 ? 's' : ''}` : '';
    } else if (section.key === 'coverages') {
        const cards = Array.isArray(contentForSummary.cards) ? contentForSummary.cards : [];
        summaryMeta = cards.length ? `${cards.length} area${cards.length !== 1 ? 's' : ''}` : '';
    } else if (section.key === 'hero_marquee_images') {
        const m = normalizeHeroMarquee(contentForSummary);
        const count = [...m.row1, ...m.row2, ...m.row3].filter((p) => (p || '').trim()).length;
        summaryMeta = count
            ? `${count} sliding image${count !== 1 ? 's' : ''} (3 rows)`
            : 'No images yet — use Edit content to upload';
    } else if (section.key === 'hero') {
        const checklist = Array.isArray(contentForSummary.checklist) ? contentForSummary.checklist : [];
        summaryMeta = checklist.length ? `${checklist.length} checklist item${checklist.length !== 1 ? 's' : ''}` : 'Text only — no banner image';
    } else if (isChannelSidebar) {
        const categories = Array.isArray(contentForSummary.categories) ? contentForSummary.categories : [];
        const channelsCount = Array.isArray(contentForSummary.channels) ? contentForSummary.channels.length : 0;
        summaryMeta =
            categories.length || channelsCount
                ? `${categories.length} menu${categories.length !== 1 ? 's' : ''} • ${channelsCount} channel${channelsCount !== 1 ? 's' : ''}`
                : '';
    }

    return (
        <div
            className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-all ${
                isEditing
                    ? 'border-emerald-200 ring-2 ring-emerald-100'
                    : 'border-slate-200 hover:border-emerald-200 hover:shadow-md hover:-translate-y-0.5'
            }`}
        >
            {/* Card header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/70 px-5 py-5">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
                        {index + 1}
                    </span>
                    <div className="min-w-0">
                        <h3 className="font-semibold text-slate-800">{label}</h3>
                        <p className="truncate font-mono text-xs text-slate-500">{section.key}</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => setEditingSection(isEditing ? null : section.id)}
                    className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition ${
                        isEditing
                            ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                            : 'bg-slate-800 text-white hover:bg-slate-700'
                    }`}
                >
                    {isEditing ? 'Cancel' : 'Edit content'}
                </button>
            </div>
            {/* Card body */}
            <div className="p-6">
                {isEditing ? (
                    <form onSubmit={handleSave} className="space-y-5">
                        {/* Section name field removed as it isn't needed */}
                        {section.key === 'benefits' && (
                            <div className="space-y-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Benefits section</p>
                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.name ?? ''}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Section label (e.g. Benefits)"
                                    />
                                    <input
                                        type="text"
                                        value={data.headline ?? ''}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Section title (e.g. Only benefits)"
                                    />
                                </div>
                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.benefit_badge_label ?? ''}
                                        onChange={(e) => setData('benefit_badge_label', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Badge label (e.g. Experience of)"
                                    />
                                    <input
                                        type="text"
                                        value={data.benefit_badge_value ?? ''}
                                        onChange={(e) => setData('benefit_badge_value', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Badge value (e.g. 10 Yrs)"
                                    />
                                </div>
                                <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/50 p-3">
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Left image</p>
                                    <input
                                        type="text"
                                        value={data.image ?? ''}
                                        onChange={(e) => {
                                            setData('image', e.target.value);
                                            setImagePreview(e.target.value);
                                        }}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="/images/benefits.png"
                                    />
                                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            className="sr-only"
                                            onChange={handleImageUpload}
                                            disabled={uploadingImage}
                                        />
                                        {uploadingImage ? 'Uploading…' : 'Upload image'}
                                    </label>
                                    {!!((imagePreview || data.image || '').trim()) && !benefitsPreviewError && (
                                        <img
                                            src={(imagePreview || data.image || '').trim()}
                                            alt=""
                                            className="max-h-[320px] w-full rounded border border-slate-200 bg-slate-100 object-contain"
                                            onError={() => setBenefitsPreviewError(true)}
                                        />
                                    )}
                                    {!!((imagePreview || data.image || '').trim()) && benefitsPreviewError && (
                                        <div className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">
                                            Preview unavailable for this image path.
                                        </div>
                                    )}
                                </div>
                                <div className="space-y-4">
                                    {benefitsItems.map((item, i) => (
                                        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                            <div className="mb-3 flex items-center justify-between">
                                                <span className="text-xs font-medium text-slate-500">Benefit card {i + 1}</span>
                                                <button type="button" onClick={() => removeBenefitsItem(i)} className="text-xs font-medium text-red-600 hover:text-red-700">Remove</button>
                                            </div>
                                            <div className="grid gap-3 md:grid-cols-2">
                                                <select
                                                    value={item.icon ?? 'satellite'}
                                                    onChange={(e) => setBenefitsItem(i, 'icon', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                >
                                                    <option value="satellite">Top Rated</option>
                                                    <option value="wifi">Fast Connected</option>
                                                    <option value="clock">Support</option>
                                                    <option value="shield">Security</option>
                                                    <option value="tv">DIY Installations</option>
                                                    <option value="tag">Pricing</option>
                                                </select>
                                                <input
                                                    type="text"
                                                    value={item.title ?? ''}
                                                    onChange={(e) => setBenefitsItem(i, 'title', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                    placeholder="Card title"
                                                />
                                            </div>
                                            <textarea
                                                rows={2}
                                                value={item.desc ?? ''}
                                                onChange={(e) => setBenefitsItem(i, 'desc', e.target.value)}
                                                className="mt-3 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                placeholder="Card description"
                                            />
                                        </div>
                                    ))}
                                    <button type="button" onClick={addBenefitsItem} className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
                                        + Add benefit card
                                    </button>
                                </div>
                            </div>
                        )}

                        {section.key === 'benefits_stats' && (
                            <div className="space-y-4 rounded-xl border border-amber-200 bg-amber-50/40 p-4">
                                <div>
                                    <p className="text-sm font-semibold text-amber-900">Stats Bar</p>
                                    <p className="text-[11px] text-amber-800/80">Gold banner with 5 numbers shown below Enjoy section</p>
                                </div>
                                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                                    {benefitsStatsItems.map((stat, i) => (
                                        <div key={i} className="relative space-y-2 rounded-lg border border-amber-200 bg-white p-3">
                                            <div className="flex items-center justify-between gap-2">
                                                <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">Stat {i + 1}</p>
                                                <RemovePointButton onClick={() => removeBenefitsStatItem(i)} label={`Remove stat ${i + 1}`} />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="block text-[11px] font-medium text-slate-600">Display value</label>
                                                <input
                                                    type="text"
                                                    value={stat.displayValue ?? stat.display_value ?? ''}
                                                    onChange={(e) => setBenefitsStatItem(i, 'displayValue', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold"
                                                    placeholder="e.g. 5+, 100GB, 1K"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="block text-[11px] font-medium text-slate-600">Label</label>
                                                <input
                                                    type="text"
                                                    value={stat.label ?? ''}
                                                    onChange={(e) => setBenefitsStatItem(i, 'label', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                    placeholder="e.g. YEARS OF EXPERIENCE"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button type="button" onClick={addBenefitsStatItem} className="rounded-lg border border-dashed border-amber-300 bg-white px-4 py-2 text-sm font-medium text-amber-900 hover:bg-amber-50">
                                    + Add stat
                                </button>
                            </div>
                        )}

                        {isWhoWeAre && (
                            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Who We Are section</p>
                                <div className="grid gap-3 md:grid-cols-1">
                                    <input
                                        type="text"
                                        value={data.headline ?? ''}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Main title"
                                    />
                                </div>
                                <textarea
                                    value={data.description ?? ''}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder="Main paragraph"
                                />
                                <textarea
                                    value={data.who_we_are_list ?? ''}
                                    onChange={(e) => setData('who_we_are_list', e.target.value)}
                                    rows={4}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder={`Checklist points (one per line)\nConnect several devices at once\nGig download speeds available everywhere`}
                                />
                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.button_text ?? ''}
                                        onChange={(e) => setData('button_text', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Button text"
                                    />
                                    <input
                                        type="text"
                                        value={data.button_url ?? ''}
                                        onChange={(e) => setData('button_url', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Button URL"
                                    />
                                </div>
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
                                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Middle overlay image</p>
                                        <input
                                            type="text"
                                            value={data.who_we_are_image2 ?? ''}
                                            onChange={(e) => setData('who_we_are_image2', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="/images/remote.png"
                                        />
                                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleWhoWeAreImageUpload('who_we_are_image2')} disabled={uploadingImage} />
                                            {uploadingImage ? 'Uploading…' : 'Upload image'}
                                        </label>
                                        {(data.who_we_are_image2 ?? '') && (
                                            <img
                                                src={data.who_we_are_image2}
                                                alt=""
                                                className="max-h-[180px] w-full rounded border border-slate-200 bg-slate-100 object-contain"
                                            />
                                        )}
                                    </div>
                                    <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
                                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Right panel image</p>
                                        <input
                                            type="text"
                                            value={data.secondary_image ?? ''}
                                            onChange={(e) => {
                                                setData('secondary_image', e.target.value);
                                                setSecondaryImagePreview(e.target.value);
                                            }}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="/images/person.png"
                                        />
                                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                            <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleWhoWeAreImageUpload('secondary_image')} disabled={uploadingImage} />
                                            {uploadingImage ? 'Uploading…' : 'Upload image'}
                                        </label>
                                        {(secondaryImagePreview || data.secondary_image) && (
                                            <img
                                                src={secondaryImagePreview || data.secondary_image}
                                                alt=""
                                                className="max-h-[180px] w-full rounded border border-slate-200 bg-slate-100 object-contain"
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {isMissionVision && (
                            <div className="grid gap-3 lg:grid-cols-2">
                                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Mission</p>
                                    <div className="flex items-center gap-2">
                                        {(imagePreview || data.image) ? (
                                            <img
                                                src={imagePreview || data.image}
                                                alt=""
                                                className="h-14 w-20 shrink-0 rounded border border-slate-200 bg-slate-100 object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded border border-dashed border-slate-200 bg-slate-50 text-[10px] text-slate-400">
                                                No image
                                            </div>
                                        )}
                                        <div className="min-w-0 flex-1 space-y-1">
                                            <input
                                                type="text"
                                                value={data.image ?? ''}
                                                onChange={(e) => {
                                                    setData('image', e.target.value);
                                                    setImagePreview(e.target.value);
                                                }}
                                                className="w-full rounded border border-slate-200 px-2 py-1 text-xs"
                                                placeholder="Image path"
                                            />
                                            <label className="inline-flex cursor-pointer items-center rounded border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                                                <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleImageUpload} disabled={uploadingImage} />
                                                {uploadingImage ? 'Uploading…' : 'Upload'}
                                            </label>
                                        </div>
                                    </div>
                                    <div className="max-h-52 space-y-1 overflow-y-auto pr-0.5">
                                        {missionPoints.map((point, i) => (
                                            <div key={i} className="flex items-center gap-1.5">
                                                <span className="w-4 shrink-0 text-center text-[10px] font-semibold text-slate-400">{i + 1}</span>
                                                <input
                                                    type="text"
                                                    value={point}
                                                    onChange={(e) => setMissionPoint(i, e.target.value)}
                                                    className="min-w-0 flex-1 rounded border border-slate-200 px-2 py-1 text-xs"
                                                    placeholder="Mission point"
                                                />
                                                <RemovePointButton onClick={() => removeMissionPoint(i)} label={`Remove mission point ${i + 1}`} />
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addMissionPoint}
                                        className="w-full rounded border border-dashed border-slate-300 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50"
                                    >
                                        + Add point
                                    </button>
                                </div>

                                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-2.5">
                                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Vision</p>
                                    <div className="flex items-center gap-2">
                                        {(secondaryImagePreview || data.secondary_image) ? (
                                            <img
                                                src={secondaryImagePreview || data.secondary_image}
                                                alt=""
                                                className="h-14 w-20 shrink-0 rounded border border-slate-200 bg-slate-100 object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded border border-dashed border-slate-200 bg-slate-50 text-[10px] text-slate-400">
                                                No image
                                            </div>
                                        )}
                                        <div className="min-w-0 flex-1 space-y-1">
                                            <input
                                                type="text"
                                                value={data.secondary_image ?? ''}
                                                onChange={(e) => {
                                                    setData('secondary_image', e.target.value);
                                                    setSecondaryImagePreview(e.target.value);
                                                }}
                                                className="w-full rounded border border-slate-200 px-2 py-1 text-xs"
                                                placeholder="Image path"
                                            />
                                            <label className="inline-flex cursor-pointer items-center rounded border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600 hover:bg-slate-50">
                                                <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleSecondaryImageUpload} disabled={uploadingImage} />
                                                {uploadingImage ? 'Uploading…' : 'Upload'}
                                            </label>
                                        </div>
                                    </div>
                                    <div className="max-h-52 space-y-1.5 overflow-y-auto pr-0.5">
                                        {visionPoints.map((point, i) => (
                                            <div key={i} className="relative rounded border border-slate-100 bg-slate-50/80 p-1.5 pt-2 pr-8">
                                                <div className="absolute right-1 top-1">
                                                    <RemovePointButton onClick={() => removeVisionPoint(i)} label={`Remove vision point ${i + 1}`} />
                                                </div>
                                                <span className="mb-1 block text-[10px] font-medium text-slate-400">#{i + 1}</span>
                                                <input
                                                    type="text"
                                                    value={point.title ?? ''}
                                                    onChange={(e) => setVisionPoint(i, 'title', e.target.value)}
                                                    className="mb-1 w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs"
                                                    placeholder="Title"
                                                />
                                                <textarea
                                                    value={point.desc ?? ''}
                                                    onChange={(e) => setVisionPoint(i, 'desc', e.target.value)}
                                                    rows={2}
                                                    className="w-full resize-none rounded border border-slate-200 bg-white px-2 py-1 text-xs leading-snug"
                                                    placeholder="Description"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addVisionPoint}
                                        className="w-full rounded border border-dashed border-slate-300 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50"
                                    >
                                        + Add point
                                    </button>
                                </div>
                            </div>
                        )}

                        {isPoweringDailyLife && (
                            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Powering Daily Life section</p>

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.name ?? ''}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Section label (e.g. POWERING DAILY LIFE)"
                                    />
                                    <input
                                        type="text"
                                        value={data.headline ?? ''}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Main title (e.g. Do More Of What You Love Every Day)"
                                    />
                                </div>

                                <input
                                    type="text"
                                    value={data.powering_daily_life_heading ?? ''}
                                    onChange={(e) => setData('powering_daily_life_heading', e.target.value)}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder="Right content heading (e.g. Save On Internet With Mobile)"
                                />

                                <textarea
                                    value={data.powering_daily_life_body ?? ''}
                                    onChange={(e) => setData('powering_daily_life_body', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder="Right content paragraph"
                                />

                                <div className="grid gap-3 md:grid-cols-3">
                                    <input
                                        type="text"
                                        value={data.powering_daily_life_price_label ?? ''}
                                        onChange={(e) => setData('powering_daily_life_price_label', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Price box label"
                                    />
                                    <input
                                        type="text"
                                        value={data.powering_daily_life_price_sub_label ?? ''}
                                        onChange={(e) => setData('powering_daily_life_price_sub_label', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Price sub label"
                                    />
                                    <input
                                        type="text"
                                        value={data.powering_daily_life_price_amount ?? ''}
                                        onChange={(e) => setData('powering_daily_life_price_amount', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Price amount (e.g. $84.00)"
                                    />
                                </div>

                                <textarea
                                    value={data.powering_daily_life_list ?? ''}
                                    onChange={(e) => setData('powering_daily_life_list', e.target.value)}
                                    rows={4}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder={`Checklist points (one per line)\nConnect several devices at once\nGig download speeds available everywhere`}
                                />

                                <textarea
                                    value={data.powering_daily_life_sidebar_items ?? ''}
                                    onChange={(e) => setData('powering_daily_life_sidebar_items', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder={`Bottom side lines (one per line)\nZoom Through The Day\nGame Your System`}
                                />

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.button_text ?? ''}
                                        onChange={(e) => setData('button_text', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Button text"
                                    />
                                    <input
                                        type="text"
                                        value={data.button_url ?? ''}
                                        onChange={(e) => setData('button_url', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Button URL"
                                    />
                                </div>

                                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Left image</p>
                                    <input
                                        type="text"
                                        value={data.image ?? ''}
                                        onChange={(e) => {
                                            setData('image', e.target.value);
                                            setImagePreview(e.target.value);
                                        }}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="/images/about.png"
                                    />
                                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                        <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleImageUpload} disabled={uploadingImage} />
                                        {uploadingImage ? 'Uploading…' : 'Upload image'}
                                    </label>
                                    {(imagePreview || data.image) && (
                                        <img
                                            src={imagePreview || data.image}
                                            alt=""
                                            className="max-h-[220px] w-full rounded border border-slate-200 bg-slate-100 object-contain"
                                            onError={(e) => {
                                                if (e.target.dataset.fallbackApplied === 'true') return;
                                                e.target.dataset.fallbackApplied = 'true';
                                                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="420" height="176" viewBox="0 0 420 176"><rect width="420" height="176" fill="%23f8fafc"/><rect x="12" y="12" width="396" height="152" rx="10" fill="%23e2e8f0"/><text x="50%25" y="53%25" dominant-baseline="middle" text-anchor="middle" fill="%2364758b" font-size="14">Image not found</text></svg>';
                                            }}
                                        />
                                    )}
                                </div>
                            </div>
                        )}

                        {section.key === 'faq' && (
                            <div className="space-y-4 rounded-xl border border-slate-300 bg-slate-50/50 p-4">
                                <div>
                                    <p className="text-sm font-semibold text-slate-800">FAQ Section</p>
                                    <p className="text-[11px] text-slate-500">Left side questions & answers, right side image</p>
                                </div>
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Questions & answers</p>
                                <div className="grid gap-3 md:grid-cols-2">
                                    <div className="space-y-1">
                                        <label className="block text-[11px] font-medium text-slate-600">Section label</label>
                                        <input
                                            type="text"
                                            value={data.name ?? ''}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="e.g. FAQ"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="block text-[11px] font-medium text-slate-600">Section title</label>
                                        <input
                                            type="text"
                                            value={data.headline ?? ''}
                                            onChange={(e) => setData('headline', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="e.g. Find what you want to know"
                                        />
                                    </div>
                                </div>
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Questions & answers</p>
                                <div className="space-y-4">
                                    {faqItems.map((item, i) => (
                                        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/30 p-4">
                                            <div className="mb-3 flex items-center justify-between gap-2">
                                                <span className="text-xs font-medium text-slate-500">Question {i + 1}</span>
                                                <RemovePointButton onClick={() => removeFaqItem(i)} label={`Remove question ${i + 1}`} />
                                            </div>
                                            <input
                                                type="text"
                                                value={item.q ?? ''}
                                                onChange={(e) => setFaqItem(i, 'q', e.target.value)}
                                                className="mb-3 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                placeholder="Question"
                                            />
                                            <textarea
                                                value={item.a ?? ''}
                                                onChange={(e) => setFaqItem(i, 'a', e.target.value)}
                                                rows={3}
                                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                placeholder="Answer"
                                            />
                                        </div>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={addFaqItem}
                                    className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                                >
                                    + Add question
                                </button>
                                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Side image</p>
                                    <div className="flex items-start gap-3">
                                        {faqPreviewImage ? (
                                            <img
                                                src={faqPreviewImage}
                                                alt=""
                                                className="h-28 w-24 shrink-0 rounded-lg border border-slate-200 object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-28 w-24 items-center justify-center rounded-lg border border-dashed border-slate-300 text-[11px] text-slate-400">No image</div>
                                        )}
                                        <div className="min-w-0 flex-1 space-y-2">
                                            <label className="inline-flex cursor-pointer items-center rounded border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50">
                                                <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleImageUpload} disabled={uploadingImage} />
                                                {uploadingImage ? 'Uploading…' : 'Upload image'}
                                            </label>
                                            {(imagePreview || data.image) && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setData('image', '');
                                                        setImagePreview('');
                                                    }}
                                                    className="block text-[11px] font-medium text-rose-600 hover:text-rose-700"
                                                >
                                                    Remove image
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {section.key === 'blog_header' && (
                            <div className="space-y-4 rounded-xl border border-slate-300 bg-slate-50/50 p-4">
                                <div>
                                    <p className="text-sm font-semibold text-slate-800">Blog Header</p>
                                    <p className="text-[11px] text-slate-500">Blog section title and view-all link on About Us page</p>
                                </div>
                                <div className="grid gap-3 md:grid-cols-2">
                                    <div className="space-y-1">
                                        <label className="block text-[11px] font-medium text-slate-600">Section label</label>
                                        <input
                                            type="text"
                                            value={data.name ?? ''}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="e.g. Blog"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="block text-[11px] font-medium text-slate-600">Section title</label>
                                        <input
                                            type="text"
                                            value={data.headline ?? ''}
                                            onChange={(e) => setData('headline', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="e.g. Our Latest Articles To Show"
                                        />
                                    </div>
                                </div>
                                <div className="grid gap-3 md:grid-cols-2">
                                    <div className="space-y-1">
                                        <label className="block text-[11px] font-medium text-slate-600">Link text</label>
                                        <input
                                            type="text"
                                            value={data.button_text ?? ''}
                                            onChange={(e) => setData('button_text', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="e.g. View All Articles"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="block text-[11px] font-medium text-slate-600">Link URL</label>
                                        <input
                                            type="text"
                                            value={data.button_url ?? ''}
                                            onChange={(e) => setData('button_url', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="e.g. /blog"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {section.key === 'hero_marquee_images' && heroMarquee && (
                            <div className="space-y-5">
                                <div>
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Hero sliding images</p>
                                    <p className="mt-1 text-sm text-slate-600">
                                        Upload 3 images for each row (9 total). Each upload saves automatically to the database and updates the home page — no extra Save click needed.
                                    </p>
                                    {heroMarqueeNotice && (
                                        <p className="mt-2 text-sm font-medium text-emerald-600">{heroMarqueeNotice}</p>
                                    )}
                                </div>
                                {[
                                    { key: 'row1', label: 'Row 1 (top)' },
                                    { key: 'row2', label: 'Row 2 (middle)' },
                                    { key: 'row3', label: 'Row 3 (bottom)' },
                                ].map(({ key: rowKey, label }) => (
                                    <div key={rowKey} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                        <p className="mb-3 text-sm font-semibold text-slate-800">{label}</p>
                                        <div className="grid gap-4 sm:grid-cols-3">
                                            {[0, 1, 2].map((index) => {
                                                const src = (heroMarquee[rowKey][index] || '').trim();
                                                const slotId = `${rowKey}-${index}`;
                                                const isBusy = uploadingHeroSlot === slotId || savingHeroSlot === slotId;
                                                return (
                                                    <div
                                                        key={slotId}
                                                        className="rounded-lg border border-slate-200 bg-white p-3"
                                                    >
                                                        <p className="mb-2 text-xs font-medium text-slate-500">Image {index + 1}</p>
                                                        <div className="mb-3 flex h-24 items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-200 bg-slate-50">
                                                            {src ? (
                                                                <img
                                                                    key={src}
                                                                    src={src}
                                                                    alt=""
                                                                    className="max-h-full max-w-full object-contain"
                                                                    onError={(e) => {
                                                                        e.target.style.display = 'none';
                                                                    }}
                                                                />
                                                            ) : (
                                                                <span className="text-xs text-slate-400">No image</span>
                                                            )}
                                                        </div>
                                                        <div className="flex flex-wrap gap-2">
                                                            <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                                                <input
                                                                    type="file"
                                                                    accept="image/jpeg,image/png"
                                                                    className="sr-only"
                                                                    onChange={handleHeroMarqueeImageUpload(rowKey, index)}
                                                                    disabled={isBusy}
                                                                />
                                                                {uploadingHeroSlot === slotId
                                                                    ? 'Uploading…'
                                                                    : savingHeroSlot === slotId
                                                                      ? 'Saving…'
                                                                      : 'Upload'}
                                                            </label>
                                                            {src && (
                                                                <button
                                                                    type="button"
                                                                    onClick={() => removeHeroMarqueeImage(rowKey, index)}
                                                                    disabled={isBusy}
                                                                    className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                                                                >
                                                                    {savingHeroSlot === slotId ? 'Saving…' : 'Remove'}
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {section.key === 'coverages' && (
                            <div className="space-y-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Coverage cards</p>
                                <p className="text-sm text-slate-600">
                                    Edit the cards shown under the Buy Now page (area name, image, and link). You can add new areas or remove any you don&apos;t need.
                                </p>
                                <div className="space-y-4">
                                    {coverageCards.map((card, i) => (
                                        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                            <div className="mb-3 flex items-center justify-between gap-2">
                                                <span className="text-xs font-medium text-slate-500">Card {i + 1}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeCoverageCard(i)}
                                                    className="text-xs font-medium text-red-600 hover:text-red-700"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                            <div className="grid gap-3 md:grid-cols-2">
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                        Name / area
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={card.title ?? ''}
                                                        onChange={(e) => setCoverageCard(i, 'title', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="e.g. Europe, United Kingdom"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                        Link (optional)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={card.link ?? ''}
                                                        onChange={(e) => setCoverageCard(i, 'link', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="Where this card should link, e.g. /packages/europe"
                                                    />
                                                </div>
                                            </div>
                                            <div className="mt-3">
                                                <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                    Image
                                                </label>
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <input
                                                        type="text"
                                                        value={card.image ?? ''}
                                                        onChange={(e) => setCoverageCard(i, 'image', e.target.value)}
                                                        className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="/images/europe.png"
                                                    />
                                                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                                        <input
                                                            type="file"
                                                            accept="image/jpeg,image/png"
                                                            className="sr-only"
                                                            onChange={handleCoverageImageUpload(i)}
                                                            disabled={uploadingImage}
                                                        />
                                                        {uploadingImage ? 'Uploading…' : 'Upload image'}
                                                    </label>
                                                    {card.image && (
                                                        <img
                                                            src={card.image}
                                                            alt={card.title ?? ''}
                                                            className="h-12 w-16 rounded-lg border border-slate-200 object-cover"
                                                            onError={(e) => {
                                                                e.target.style.display = 'none';
                                                            }}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={addCoverageCard}
                                    className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                                >
                                    + Add card
                                </button>
                            </div>
                        )}

                        {section.key === 'services_intro' && (
                            <div className="space-y-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Service cards</p>
                                <p className="text-sm text-slate-600">
                                    Edit card icon, title, description and read more text/link. You can also add new cards.
                                </p>
                                <div className="space-y-4">
                                    {servicesIntroCards.map((card, i) => (
                                        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                            <div className="mb-3 flex items-center justify-between gap-2">
                                                <span className="text-xs font-medium text-slate-500">Card {i + 1}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeServicesIntroCard(i)}
                                                    className="text-xs font-medium text-red-600 hover:text-red-700"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                            <div className="grid gap-3 md:grid-cols-2">
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Icon</label>
                                                    <select
                                                        value={card.icon ?? 'live_tv'}
                                                        onChange={(e) => setServicesIntroCard(i, 'icon', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                    >
                                                        <option value="live_tv">Live TV</option>
                                                        <option value="movies">Movies</option>
                                                        <option value="web_series">Web Series</option>
                                                        <option value="sports">Sports</option>
                                                        <option value="kids">Kids</option>
                                                        <option value="documentaries">Documentaries</option>
                                                        <option value="news">News</option>
                                                        <option value="support">Support</option>
                                                        <option value="international">International</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Title</label>
                                                    <input
                                                        type="text"
                                                        value={card.title ?? ''}
                                                        onChange={(e) => setServicesIntroCard(i, 'title', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="e.g. Live Tv"
                                                    />
                                                </div>
                                            </div>
                                            <div className="mt-3">
                                                <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Card text</label>
                                                <textarea
                                                    rows={2}
                                                    value={card.description ?? ''}
                                                    onChange={(e) => setServicesIntroCard(i, 'description', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                    placeholder="Short text shown below title"
                                                />
                                            </div>
                                            <div className="mt-3 grid gap-3 md:grid-cols-2">
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Read more text</label>
                                                    <input
                                                        type="text"
                                                        value={card.readMoreText ?? 'Read More'}
                                                        onChange={(e) => setServicesIntroCard(i, 'readMoreText', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="Read More"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Read more link</label>
                                                    <input
                                                        type="text"
                                                        value={card.link ?? '#'}
                                                        onChange={(e) => setServicesIntroCard(i, 'link', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="/services or https://..."
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={addServicesIntroCard}
                                    className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                                >
                                    + Add card
                                </button>
                            </div>
                        )}

                        {section.key === 'device_logos' && (
                            <div className="space-y-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Device logos</p>
                                <p className="text-sm text-slate-600">
                                    Upload logos directly. Compact table with preview.
                                </p>
                                <div className="overflow-x-auto rounded-xl border border-slate-200">
                                    <table className="min-w-full divide-y divide-slate-200 bg-white text-sm">
                                        <thead className="bg-slate-50">
                                            <tr>
                                                <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Preview</th>
                                                <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Upload</th>
                                                <th className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {deviceLogos.map((logo, i) => (
                                                <tr key={i}>
                                                    <td className="px-3 py-2">
                                                        {(logo.src || '').trim() !== '' ? (
                                                            <img
                                                                src={logo.src}
                                                                alt=""
                                                                className="h-10 w-10 rounded border border-slate-200 object-contain bg-white p-1"
                                                                onError={(e) => {
                                                                    e.target.style.display = 'none';
                                                                }}
                                                            />
                                                        ) : (
                                                            <span className="text-xs text-slate-400">No image</span>
                                                        )}
                                                    </td>
                                                    <td className="px-3 py-2">
                                                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                                            <input
                                                                type="file"
                                                                accept="image/jpeg,image/png"
                                                                className="sr-only"
                                                                onChange={handleDeviceLogoUpload(i)}
                                                                disabled={uploadingImage}
                                                            />
                                                            {uploadingImage ? 'Uploading…' : 'Upload logo'}
                                                        </label>
                                                    </td>
                                                    <td className="px-3 py-2 text-right">
                                                        <button
                                                            type="button"
                                                            onClick={() => removeDeviceLogo(i)}
                                                            className="text-xs font-medium text-red-600 hover:text-red-700"
                                                        >
                                                            Remove
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <button
                                    type="button"
                                    onClick={addDeviceLogo}
                                    className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                                >
                                    + Add logo
                                </button>
                            </div>
                        )}

                        {section.key === 'pricing_plans' && (
                            <div className="space-y-4">
                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.description || ''}
                                        onChange={(e) => setData('description', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Section label"
                                    />
                                    <input
                                        type="text"
                                        value={data.headline || ''}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Section title"
                                    />
                                </div>
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Pricing plan cards</p>
                                <p className="text-sm text-slate-600">
                                    Edit all 4 pricing cards: badge, title, subtitle, background image, features and button.
                                </p>
                                <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                                    {pricingCards.slice(0, 4).map((card, i) => (
                                        <button
                                            key={i}
                                            type="button"
                                            onClick={() => setActivePricingCard(i)}
                                            className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                                                activePricingCard === i
                                                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                                                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                                            }`}
                                        >
                                            <div className="font-semibold">Card {i + 1}</div>
                                            <div className="truncate text-[11px] opacity-80">
                                                {(card?.planTitle ?? '').trim() || `Pricing Card ${i + 1}`}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                                <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                    <p className="mb-3 text-xs font-medium text-slate-500">Editing Card {activePricingCard + 1}</p>
                                    <div className="grid gap-3 md:grid-cols-2">
                                        <input
                                            type="text"
                                            value={pricingCards[activePricingCard]?.badge ?? ''}
                                            onChange={(e) => setPricingCard(activePricingCard, 'badge', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="Top badge text"
                                        />
                                        <input
                                            type="text"
                                            value={pricingCards[activePricingCard]?.planTitle ?? ''}
                                            onChange={(e) => setPricingCard(activePricingCard, 'planTitle', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="Plan title (e.g. 3 Months)"
                                        />
                                    </div>
                                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                                        <input
                                            type="text"
                                            value={pricingCards[activePricingCard]?.planSubtitle ?? ''}
                                            onChange={(e) => setPricingCard(activePricingCard, 'planSubtitle', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="Plan subtitle"
                                        />
                                        <input
                                            type="text"
                                            value={pricingCards[activePricingCard]?.buttonText ?? ''}
                                            onChange={(e) => setPricingCard(activePricingCard, 'buttonText', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="Button text"
                                        />
                                    </div>
                                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <label className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                Card top image
                                            </label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handlePricingCardImageUpload(activePricingCard, 'deviceImage')}
                                                    className="block w-full text-xs"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setPricingCard(activePricingCard, 'deviceImage', '')}
                                                    className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                                                >
                                                    Remove
                                                </button>
                                                {uploadingPricingCardImage === `${activePricingCard}-deviceImage` && (
                                                    <span className="text-xs text-slate-500">Uploading...</span>
                                                )}
                                            </div>
                                            {(pricingCards[activePricingCard]?.deviceImage ?? '').trim() !== '' && (
                                                <img src={pricingCards[activePricingCard].deviceImage} alt="" className="h-16 w-24 rounded border border-slate-200 object-contain bg-white p-1" />
                                            )}
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                Background image
                                            </label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handlePricingCardImageUpload(activePricingCard, 'backgroundImage')}
                                                    className="block w-full text-xs"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setPricingCard(activePricingCard, 'backgroundImage', '')}
                                                    className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"
                                                >
                                                    Remove
                                                </button>
                                                {uploadingPricingCardImage === `${activePricingCard}-backgroundImage` && (
                                                    <span className="text-xs text-slate-500">Uploading...</span>
                                                )}
                                            </div>
                                            {(pricingCards[activePricingCard]?.backgroundImage ?? '').trim() !== '' && (
                                                <img src={pricingCards[activePricingCard].backgroundImage} alt="" className="h-16 w-24 rounded border border-slate-200 object-cover bg-white p-1" />
                                            )}
                                        </div>
                                        <input
                                            type="text"
                                            value={pricingCards[activePricingCard]?.buttonUrl ?? ''}
                                            onChange={(e) => setPricingCard(activePricingCard, 'buttonUrl', e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="Button URL"
                                        />
                                        <textarea
                                            rows={3}
                                            value={Array.isArray(pricingCards[activePricingCard]?.features) ? pricingCards[activePricingCard].features.join('\n') : ''}
                                            onChange={(e) => setPricingCard(activePricingCard, 'features', e.target.value.split(/\r?\n/))}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                            placeholder="Features (one per line)"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {section.key === 'our_content' && (
                            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Our Content Section</p>

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.name ?? ''}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Section label (e.g. Our Content)"
                                    />
                                    <input
                                        type="text"
                                        value={data.headline ?? ''}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Main title (e.g. More to Stream)"
                                    />
                                </div>

                                <textarea
                                    value={data.description ?? ''}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder="Paragraph 1"
                                />

                                <textarea
                                    value={data.our_content_paragraph2 ?? ''}
                                    onChange={(e) => setData('our_content_paragraph2', e.target.value)}
                                    rows={2}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder="Paragraph 2"
                                />

                                <textarea
                                    value={data.our_content_list ?? ''}
                                    onChange={(e) => setData('our_content_list', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder={`Points (one per line)\n500 indian channels 4K\n500K new and old movies`}
                                />

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.button_text ?? ''}
                                        onChange={(e) => setData('button_text', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Button text"
                                    />
                                    <input
                                        type="text"
                                        value={data.button_url ?? ''}
                                        onChange={(e) => setData('button_url', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Button URL"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                            <input
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp"
                                                className="sr-only"
                                                onChange={handleImageUpload}
                                                disabled={uploadingImage}
                                            />
                                            {uploadingImage ? 'Uploading…' : 'Upload section image'}
                                        </label>
                                        {(imagePreview || data.image) && (
                                            <div className="flex items-center gap-2">
                                                <img
                                                    src={imagePreview || data.image}
                                                    alt=""
                                                    className="h-12 w-20 rounded-lg border border-slate-200 object-cover"
                                                />
                                                <span className="text-xs text-slate-500">Preview</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {section.key === 'enjoy' && isAboutUsEnjoy && (
                            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Enjoy Your Time</p>

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.name ?? ''}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Label (e.g. ENJOY)"
                                    />
                                    <input
                                        type="text"
                                        value={data.headline ?? ''}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Main title (use \n for line break)"
                                    />
                                </div>

                                <textarea
                                    value={data.enjoy_body ?? data.description ?? ''}
                                    onChange={(e) => {
                                        setData('enjoy_body', e.target.value);
                                        setData('description', e.target.value);
                                    }}
                                    rows={3}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder="Description paragraph"
                                />

                                <input
                                    type="text"
                                    value={data.enjoy_promo_text ?? ''}
                                    onChange={(e) => setData('enjoy_promo_text', e.target.value)}
                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder="Promo text (e.g. Subscribe Nestor TV Box & Get Free Wi-Fi For 1 Month)"
                                />

                                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Left image</p>
                                    <div className="flex items-center gap-3">
                                        {(imagePreview || data.image) ? (
                                            <img src={imagePreview || data.image} alt="" className="h-20 w-28 rounded border border-slate-200 object-contain bg-slate-50" />
                                        ) : (
                                            <div className="flex h-20 w-28 items-center justify-center rounded border border-dashed border-slate-300 text-[11px] text-slate-400">No image</div>
                                        )}
                                        <div className="min-w-0 flex-1 space-y-1">
                                            <label className="inline-flex cursor-pointer items-center rounded border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50">
                                                <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleImageUpload} disabled={uploadingImage} />
                                                {uploadingImage ? 'Uploading…' : 'Upload image'}
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-3 rounded-lg border-2 border-red-200 bg-red-50/40 p-3">
                                        <div>
                                            <p className="text-sm font-semibold text-red-800">Card 1 — Price Box</p>
                                            <p className="text-[11px] text-red-700/80">Red pricing card on the right side</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-[11px] font-medium text-slate-600">Top label</label>
                                            <input
                                                type="text"
                                                value={data.enjoy_price_box_label ?? ''}
                                                onChange={(e) => setData('enjoy_price_box_label', e.target.value)}
                                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                placeholder="e.g. STARTING FROM"
                                            />
                                        </div>
                                        <div className="grid gap-2 sm:grid-cols-2">
                                            <div className="space-y-2">
                                                <label className="block text-[11px] font-medium text-slate-600">Price amount</label>
                                                <input
                                                    type="text"
                                                    value={data.enjoy_price_amount ?? ''}
                                                    onChange={(e) => setData('enjoy_price_amount', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                    placeholder="e.g. $49.99"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[11px] font-medium text-slate-600">Price suffix</label>
                                                <input
                                                    type="text"
                                                    value={data.enjoy_price_label ?? ''}
                                                    onChange={(e) => setData('enjoy_price_label', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                    placeholder="e.g. /month"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3 rounded-lg border-2 border-slate-300 bg-slate-50 p-3">
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800">Card 2 — Prepaid Box</p>
                                            <p className="text-[11px] text-slate-500">White bordered card next to price box</p>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-[11px] font-medium text-slate-600">Title</label>
                                            <input
                                                type="text"
                                                value={data.enjoy_prepaid_title ?? ''}
                                                onChange={(e) => setData('enjoy_prepaid_title', e.target.value)}
                                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                placeholder="e.g. Nestor prepaid internet"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-[11px] font-medium text-slate-600">Subtitle</label>
                                            <input
                                                type="text"
                                                value={data.enjoy_prepaid_subtitle ?? ''}
                                                onChange={(e) => setData('enjoy_prepaid_subtitle', e.target.value)}
                                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                placeholder="e.g. Only pay for the internet you need"
                                            />
                                        </div>
                                        <div className="grid gap-2 sm:grid-cols-2">
                                            <div className="space-y-2">
                                                <label className="block text-[11px] font-medium text-slate-600">Link text</label>
                                                <input
                                                    type="text"
                                                    value={data.enjoy_prepaid_link_text ?? ''}
                                                    onChange={(e) => setData('enjoy_prepaid_link_text', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                    placeholder="e.g. Learn More"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="block text-[11px] font-medium text-slate-600">Link URL</label>
                                                <input
                                                    type="text"
                                                    value={data.enjoy_prepaid_link_url ?? ''}
                                                    onChange={(e) => setData('enjoy_prepaid_link_url', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                    placeholder="e.g. /contact"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2 rounded-lg border border-teal-200 bg-teal-50/40 p-3">
                                    <p className="text-sm font-semibold text-teal-900">Main Button</p>
                                    <p className="text-[11px] text-teal-800/80">Green button below the two cards</p>
                                    <div className="grid gap-3 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <label className="block text-[11px] font-medium text-slate-600">Button text</label>
                                            <input
                                                type="text"
                                                value={data.button_text ?? ''}
                                                onChange={(e) => setData('button_text', e.target.value)}
                                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                placeholder="e.g. View All Pricing Plan"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="block text-[11px] font-medium text-slate-600">Button URL</label>
                                            <input
                                                type="text"
                                                value={data.button_url ?? ''}
                                                onChange={(e) => setData('button_url', e.target.value)}
                                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                                                placeholder="e.g. /buy-now"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {section.key === 'enjoy' && !isAboutUsEnjoy && (
                            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Enjoy Section</p>

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.name ?? ''}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Label (e.g. Enjoy Your Time)"
                                    />
                                    <input
                                        type="text"
                                        value={data.headline ?? ''}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Main heading"
                                    />
                                </div>

                                <textarea
                                    value={data.description ?? ''}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={2}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder="Subtitle under posters"
                                />

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.button_text ?? ''}
                                        onChange={(e) => setData('button_text', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Button text"
                                    />
                                    <input
                                        type="text"
                                        value={data.button_url ?? ''}
                                        onChange={(e) => setData('button_url', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Button URL"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <p className="text-xs text-slate-500">Each card has its own upload and remove controls.</p>
                                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
                                        {(enjoyImages.length > 0 ? enjoyImages : ['']).map((src, i) => (
                                            <div key={`enjoy-card-${i}`} className="rounded-lg border border-slate-200 bg-white p-2">
                                                {src ? (
                                                    <img src={src} alt="" className="h-20 w-full rounded object-cover" />
                                                ) : (
                                                    <div className="flex h-20 w-full items-center justify-center rounded border border-dashed border-slate-300 bg-slate-50 text-[11px] text-slate-400">
                                                        No image
                                                    </div>
                                                )}
                                                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                                                    <label className="inline-flex cursor-pointer items-center justify-center rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50">
                                                        <input
                                                            type="file"
                                                            accept="image/jpeg,image/png,image/webp"
                                                            className="sr-only"
                                                            onChange={handleEnjoyImageUpload(i)}
                                                            disabled={uploadingEnjoyCardIndex === i}
                                                        />
                                                        {uploadingEnjoyCardIndex === i ? 'Uploading…' : 'Upload'}
                                                    </label>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeEnjoyImage(i)}
                                                        className="rounded border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-medium text-rose-600 hover:bg-rose-100"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={addEnjoyImageCard}
                                        disabled={enjoyImages.length >= 12}
                                        className="rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {enjoyImages.length >= 12 ? 'Max 12 cards reached' : '+ Add poster card'}
                                    </button>
                                </div>
                            </div>
                        )}

                        {section.key === 'trial_cta' && (
                            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Trial CTA Section</p>

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.name ?? ''}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Label (e.g. TRIAL)"
                                    />
                                    <input
                                        type="text"
                                        value={data.headline ?? ''}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="Main title"
                                    />
                                </div>

                                <textarea
                                    value={data.description ?? ''}
                                    onChange={(e) => setData('description', e.target.value)}
                                    rows={2}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-relaxed text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder="Subtitle text"
                                />

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.trial_price_prefix ?? ''}
                                        onChange={(e) => setData('trial_price_prefix', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Price prefix (e.g. free)"
                                    />
                                    <input
                                        type="text"
                                        value={data.trial_price_suffix ?? ''}
                                        onChange={(e) => setData('trial_price_suffix', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Price suffix (e.g. / 1 Days)"
                                    />
                                </div>

                                <input
                                    type="text"
                                    value={data.trial_price_note ?? ''}
                                    onChange={(e) => setData('trial_price_note', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                                    placeholder="Price note text"
                                />

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.button_text ?? ''}
                                        onChange={(e) => setData('button_text', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Primary button text"
                                    />
                                    <input
                                        type="text"
                                        value={data.button_url ?? ''}
                                        onChange={(e) => setData('button_url', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Primary button URL"
                                    />
                                </div>

                                <div className="grid gap-3 md:grid-cols-2">
                                    <input
                                        type="text"
                                        value={data.trial_secondary_button_text ?? ''}
                                        onChange={(e) => setData('trial_secondary_button_text', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Secondary button text"
                                    />
                                    <input
                                        type="text"
                                        value={data.trial_secondary_button_url ?? ''}
                                        onChange={(e) => setData('trial_secondary_button_url', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                                        placeholder="Secondary button URL (tel:...)"
                                    />
                                </div>

                                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3">
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Background image</p>
                                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            className="sr-only"
                                            onChange={handleImageUpload}
                                            disabled={uploadingImage}
                                        />
                                        {uploadingImage ? 'Uploading…' : 'Upload background'}
                                    </label>
                                    {(imagePreview || data.image) && (
                                        <img src={imagePreview || data.image} alt="" className="h-16 w-full rounded border border-slate-200 object-cover" />
                                    )}
                                </div>
                            </div>
                        )}

                        {section.key === 'steps' && (
                            <div className="space-y-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Setup steps</p>
                                <p className="text-sm text-slate-600">
                                    Edit each step card shown on Setup Guide (image, step title, and description). Uploaded images show preview immediately.
                                </p>
                                <div className="space-y-4">
                                    {stepCards.map((step, i) => (
                                        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                            <div className="mb-3 flex items-center justify-between gap-2">
                                                <span className="text-xs font-medium text-slate-500">Step card {i + 1}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeStepCard(i)}
                                                    className="text-xs font-medium text-red-600 hover:text-red-700"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                            <div className="grid gap-3 md:grid-cols-2">
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                        Title
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={step.title ?? ''}
                                                        onChange={(e) => setStepCard(i, 'title', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="e.g. Step 1"
                                                    />
                                                </div>
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                        Description
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={step.description ?? ''}
                                                        onChange={(e) => setStepCard(i, 'description', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="Step explanation shown below title"
                                                    />
                                                </div>
                                            </div>
                                            <div className="mt-3">
                                                <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                    Image
                                                </label>
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <input
                                                        type="text"
                                                        value={step.image ?? ''}
                                                        onChange={(e) => setStepCard(i, 'image', e.target.value)}
                                                        className="flex-1 min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="/images/plug.png"
                                                    />
                                                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                                                        <input
                                                            type="file"
                                                            accept="image/jpeg,image/png"
                                                            className="sr-only"
                                                            onChange={handleStepImageUpload(i)}
                                                            disabled={uploadingImage}
                                                        />
                                                        {uploadingImage ? 'Uploading…' : 'Upload image'}
                                                    </label>
                                                    {step.image && (
                                                        <img
                                                            src={step.image}
                                                            alt={step.title ?? ''}
                                                            className="h-12 w-16 rounded-lg border border-slate-200 object-cover"
                                                            onError={(e) => {
                                                                e.target.style.display = 'none';
                                                            }}
                                                        />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={addStepCard}
                                    className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                                >
                                    + Add step
                                </button>
                            </div>
                        )}

                        {section.key === 'android_section' && (
                            <div className="space-y-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Android section content</p>
                                <p className="text-sm text-slate-600">
                                    Update android section heading, list items, and the Download App link shown on setup guide page.
                                </p>
                                <div>
                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                        Section title
                                    </label>
                                    <input
                                        type="text"
                                        value={data.android_title ?? ''}
                                        onChange={(e) => setData('android_title', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="How to Install on Android Devices"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Steps</p>
                                    {androidSteps.map((step, i) => (
                                        <div key={i} className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value={step ?? ''}
                                                onChange={(e) => setAndroidStep(i, e.target.value)}
                                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                placeholder={`Step ${i + 1}`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeAndroidStep(i)}
                                                className="rounded-lg border border-red-200 bg-red-50 px-2.5 py-2 text-xs font-medium text-red-700 hover:bg-red-100"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={addAndroidStep}
                                        className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                                    >
                                        + Add step
                                    </button>
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                        Download app link (optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.android_download_url ?? ''}
                                        onChange={(e) => setData('android_download_url', e.target.value)}
                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="https://example.com/download-app"
                                    />
                                    {(data.android_download_url || '').trim() !== '' && (
                                        <a
                                            href={data.android_download_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-2 inline-flex text-sm font-medium text-emerald-600 hover:text-emerald-700"
                                        >
                                            Preview download link
                                        </a>
                                    )}
                                </div>
                            </div>
                        )}

                        {section.key === 'contact_cards' && (
                            <div className="space-y-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Contact cards</p>
                                <p className="text-sm text-slate-600">
                                    Update Location, Phone, and Mail cards shown on the Contact page.
                                </p>
                                <div className="space-y-4">
                                    {contactCards.map((card, i) => (
                                        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                            {(() => {
                                                const cardType = card.type ?? (i === 0 ? 'location' : i === 1 ? 'phone' : 'mail');
                                                const cardTypeLabel = cardType.charAt(0).toUpperCase() + cardType.slice(1);
                                                return (
                                            <div className="mb-3 grid gap-3 md:grid-cols-2">
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                        Card type
                                                    </label>
                                                    <div className="w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm font-medium capitalize text-slate-700">
                                                        {cardTypeLabel}
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                        Title
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={card.title ?? ''}
                                                        onChange={(e) => setContactCard(i, 'title', e.target.value)}
                                                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                        placeholder="e.g. Location"
                                                    />
                                                </div>
                                            </div>
                                                );
                                            })()}
                                            <div>
                                                <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                                    Lines (one per line)
                                                </label>
                                                <textarea
                                                    rows={4}
                                                    value={Array.isArray(card.lines) ? card.lines.join('\n') : ''}
                                                    onChange={(e) => setContactCard(i, 'linesText', e.target.value)}
                                                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                                    placeholder="Line 1&#10;Line 2&#10;Line 3"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {section.key === 'map_embed' && (
                            <div className="space-y-2">
                                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Google map embed link
                                </label>
                                <input
                                    type="text"
                                    value={data.map_embed_src ?? ''}
                                    onChange={(e) => setData('map_embed_src', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder="https://www.google.com/maps?q=...&output=embed"
                                />
                                <p className="text-xs text-slate-500">
                                    Paste only embed URL (`output=embed`) for best result.
                                </p>
                            </div>
                        )}

                        {isChannelSidebar && (
                            <div className="space-y-4">
                                <div>
                                    <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                        Sidebar top title
                                    </label>
                                    <input
                                        type="text"
                                        value={data.headline}
                                        onChange={(e) => setData('headline', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="e.g. VboxTV Channel Hub"
                                    />
                                </div>

                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Sidebar menus</p>
                                <div className="flex flex-wrap items-center gap-2">
                                    <input
                                        type="text"
                                        value={sidebarMenuInput}
                                        onChange={(e) => setSidebarMenuInput(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), saveSidebarMenu())}
                                        placeholder="Enter side menu name"
                                        className="min-w-[140px] max-w-[280px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    />
                                    <button
                                        type="button"
                                        onClick={saveSidebarMenu}
                                        className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                                    >
                                        {sidebarEditIndex !== null ? (
                                            'Update'
                                        ) : (
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                            </svg>
                                        )}
                                    </button>
                                    {sidebarEditIndex !== null && (
                                        <button
                                            type="button"
                                            onClick={() => { setSidebarMenuInput(''); setSidebarEditIndex(null); }}
                                            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                                <div className="overflow-hidden rounded-xl border border-slate-200">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-100">
                                            <tr>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">#</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">Menu name</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">Menu ID</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700 text-right">Edit</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700 text-right">Delete</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {sidebarCategories.length === 0 ? (
                                                <tr>
                                                    <td colSpan={5} className="px-4 py-6 text-center text-slate-500">
                                                        No sidebar menus yet. Add one above.
                                                    </td>
                                                </tr>
                                            ) : (
                                                sidebarCategories.map((cat, i) => (
                                                    <tr key={i} className="bg-white hover:bg-slate-50/50">
                                                        <td className="px-4 py-2.5 text-slate-600">{i + 1}</td>
                                                        <td className="px-4 py-2.5 font-medium text-slate-800">{cat.label || '—'}</td>
                                                        <td className="px-4 py-2.5 font-mono text-xs text-slate-600">{cat.id || '—'}</td>
                                                        <td className="px-4 py-2.5 text-right">
                                                            <button
                                                                type="button"
                                                                onClick={() => startEditSidebarCategory(i)}
                                                                className="text-emerald-600 hover:text-emerald-700 font-medium"
                                                            >
                                                                Edit
                                                            </button>
                                                        </td>
                                                        <td className="px-4 py-2.5 text-right">
                                                            <button
                                                                type="button"
                                                                onClick={() => removeSidebarCategory(i)}
                                                                className="text-red-600 hover:text-red-700 font-medium"
                                                            >
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>

                                <hr className="my-3 border-slate-200" />

                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Channels</p>
                                <div className="flex flex-wrap items-end gap-2">
                                    <div className="min-w-[140px] max-w-[200px]">
                                        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Name</label>
                                        <input
                                            type="text"
                                            value={channelNameInput}
                                            onChange={(e) => setChannelNameInput(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), saveChannel())}
                                            placeholder="e.g. Star Vijay"
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        />
                                    </div>
                                    <div className="min-w-[120px] max-w-[180px]">
                                        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Menu</label>
                                        <select
                                            value={channelCategoryInput || (sidebarCategories[0]?.id ?? '')}
                                            onChange={(e) => setChannelCategoryInput(e.target.value)}
                                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        >
                                            {sidebarCategories.map((cat) => (
                                                <option key={cat.id || cat.label} value={cat.id || ''}>
                                                    {cat.label || cat.id}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="min-w-[140px] max-w-[240px]">
                                        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Image</label>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value={channelImageInput}
                                                onChange={(e) => setChannelImageInput(e.target.value)}
                                                placeholder="/images/logo.png"
                                                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                            />
                                            <label className="shrink-0 cursor-pointer rounded-lg border border-slate-200 bg-white px-2 py-2 text-slate-600 hover:bg-slate-50">
                                                <input
                                                    type="file"
                                                    accept="image/jpeg,image/png"
                                                    className="sr-only"
                                                    onChange={handleChannelFormImageUpload}
                                                    disabled={uploadingImage}
                                                />
                                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                                                </svg>
                                            </label>
                                        </div>
                                    </div>
                                    <div className="min-w-[120px]">
                                        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">Popularity</label>
                                        <label className="inline-flex h-[38px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                                            <input
                                                type="checkbox"
                                                checked={channelPopularInput}
                                                onChange={(e) => setChannelPopularInput(e.target.checked)}
                                                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-400"
                                            />
                                            Popular
                                        </label>
                                    </div>
                                    <div className="min-w-[90px]">
                                        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">HD</label>
                                        <label className="inline-flex h-[38px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                                            <input
                                                type="radio"
                                                name={`channel-badge-${section.id}`}
                                                checked={channelBadgeInput === 'hd'}
                                                onChange={() => setChannelBadgeInput('hd')}
                                                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-400"
                                            />
                                            HD
                                        </label>
                                    </div>
                                    <div className="min-w-[90px]">
                                        <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-slate-500">News</label>
                                        <label className="inline-flex h-[38px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                                            <input
                                                type="radio"
                                                name={`channel-badge-${section.id}`}
                                                checked={channelBadgeInput === 'news'}
                                                onChange={() => setChannelBadgeInput('news')}
                                                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-400"
                                            />
                                            News
                                        </label>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={saveChannel}
                                        className="inline-flex h-[38px] items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
                                    >
                                        {channelEditIndex !== null ? (
                                            'Update'
                                        ) : (
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                            </svg>
                                        )}
                                    </button>
                                    {channelEditIndex !== null && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setChannelNameInput('');
                                                setChannelImageInput('');
                                                setChannelCategoryInput(sidebarCategories[0]?.id ?? 'tamil');
                                                setChannelPopularInput(false);
                                                setChannelBadgeInput('');
                                                setChannelEditIndex(null);
                                            }}
                                            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                                <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-100">
                                            <tr>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">#</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">Channel name</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">Menu</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">Image</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">Popular</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">HD</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700">News</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700 text-right">Edit</th>
                                                <th className="px-4 py-2.5 font-semibold text-slate-700 text-right">Delete</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {channelItems.length === 0 ? (
                                                <tr>
                                                    <td colSpan={9} className="px-4 py-6 text-center text-slate-500">
                                                        No channels yet. Add one above.
                                                    </td>
                                                </tr>
                                            ) : (
                                                channelItems.map((ch, i) => (
                                                    <tr key={i} className="bg-white hover:bg-slate-50/50">
                                                        <td className="px-4 py-2.5 text-slate-600">{i + 1}</td>
                                                        <td className="px-4 py-2.5 font-medium text-slate-800">{ch.name || '—'}</td>
                                                        <td className="px-4 py-2.5 text-slate-600">
                                                            {sidebarCategories.find((c) => (c.id || '') === (ch.category || ''))?.label || ch.category || '—'}
                                                        </td>
                                                        <td className="px-4 py-2.5">
                                                            {(ch.image && String(ch.image).toLowerCase() !== 'null') ? (
                                                                <img
                                                                    src={ch.image}
                                                                    alt={ch.name ?? ''}
                                                                    className="h-10 w-10 rounded-full border border-slate-200 object-cover"
                                                                    onError={(e) => { e.target.style.display = 'none'; }}
                                                                />
                                                            ) : (
                                                                <span className="text-slate-400">—</span>
                                                            )}
                                                        </td>
                                                        <td className="px-4 py-2.5 text-slate-700">
                                                            {ch.popular ? 'Yes' : 'No'}
                                                        </td>
                                                        <td className="px-4 py-2.5 text-slate-700">
                                                            {ch.hd ? 'Yes' : 'No'}
                                                        </td>
                                                        <td className="px-4 py-2.5 text-slate-700">
                                                            {ch.news ? 'Yes' : 'No'}
                                                        </td>
                                                        <td className="px-4 py-2.5 text-right">
                                                            <button
                                                                type="button"
                                                                onClick={() => startEditChannel(i)}
                                                                className="font-medium text-emerald-600 hover:text-emerald-700"
                                                            >
                                                                Edit
                                                            </button>
                                                        </td>
                                                        <td className="px-4 py-2.5 text-right">
                                                            <button
                                                                type="button"
                                                                onClick={() => removeChannelItem(i)}
                                                                className="font-medium text-red-600 hover:text-red-700"
                                                            >
                                                                Delete
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {section.key === 'brand_carousel' && (
                            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Brand logos</p>
                                <p className="text-xs text-slate-500">
                                    Upload brand logos — they appear in the scrolling logo strip on the About Us page.
                                </p>
                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="sr-only"
                                        onChange={handleImageUpload}
                                        disabled={uploadingImage}
                                    />
                                    {uploadingImage ? 'Uploading…' : 'Upload logo'}
                                </label>
                                {brandImages.length > 0 ? (
                                    <div className="flex flex-wrap gap-3">
                                        {brandImages.map((src, i) => (
                                            <div key={`${i}-${src}`} className="relative rounded-lg border border-slate-200 bg-white p-2 pt-3 pr-8">
                                                <div className="absolute right-1 top-1">
                                                    <RemovePointButton onClick={() => removeBrandImage(i)} label={`Remove brand logo ${i + 1}`} />
                                                </div>
                                                <img
                                                    src={src}
                                                    alt={`Brand logo ${i + 1}`}
                                                    className="h-16 w-24 object-contain object-center"
                                                    onError={(e) => {
                                                        e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="96" height="64" viewBox="0 0 96 64"><rect fill=%23f1f5f9 width="96" height="64"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill=%2394a3b8" font-size="10">No image</text></svg>';
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-8 text-center text-sm text-slate-500">
                                        No logos yet. Upload your first brand logo above.
                                    </div>
                                )}
                            </div>
                        )}

                        {!isChannelSidebar && !isSetupGuideIntro && !isSetupGuideHero && (section.key !== 'hero' || isAboutUsHero) && section.key !== 'faq' && section.key !== 'brand_carousel' && section.key !== 'coverages' && section.key !== 'device_logos' && section.key !== 'pricing_plans' && section.key !== 'our_content' && section.key !== 'powering_daily_life' && section.key !== 'enjoy' && section.key !== 'trial_cta' && section.key !== 'benefits' && section.key !== 'benefits_stats' && section.key !== 'steps' && section.key !== 'android_section' && section.key !== 'contact_cards' && section.key !== 'map_embed' && section.key !== 'hero_marquee_images' && section.key !== 'who_we_are' && section.key !== 'blog_header' && !isMissionVision && (
                            <div>
                                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                    {section.key === 'mission_vision' ? 'Mission heading' : 'Main heading shown to visitors'}
                                </label>
                                <input
                                    type="text"
                                    value={data.headline}
                                    onChange={(e) => setData('headline', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder={section.key === 'mission_vision'
                                        ? 'e.g. Our Mission'
                                        : isAboutUsHero
                                            ? 'Hero title shown in About Us banner'
                                            : 'For example: Enjoy top quality streaming with Vbox'}
                                />
                            </div>
                        )}
                        {!isChannelSidebar && !isAboutUsHero && section.key !== 'faq' && section.key !== 'brand_carousel' && section.key !== 'coverages' && section.key !== 'device_logos' && section.key !== 'pricing_plans' && section.key !== 'our_content' && section.key !== 'powering_daily_life' && section.key !== 'enjoy' && section.key !== 'trial_cta' && section.key !== 'benefits' && section.key !== 'benefits_stats' && section.key !== 'steps' && section.key !== 'android_section' && section.key !== 'contact_cards' && section.key !== 'map_embed' && section.key !== 'hero_marquee_images' && section.key !== 'who_we_are' && section.key !== 'blog_header' && !isMissionVision && (
                        <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                {section.key === 'mission_vision'
                                    ? 'Vision heading'
                                    : isSetupGuideHero
                                        ? 'Intro paragraph text'
                                    : isSetupGuideIntro
                                        ? 'Intro paragraph text'
                                        : 'Supporting text / description'}
                            </label>
                            <textarea
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                rows={section.key === 'mission_vision' ? 2 : (isSetupGuideIntro || isSetupGuideHero) ? 5 : 4}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm leading-relaxed text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                placeholder={section.key === 'mission_vision'
                                    ? 'e.g. Our Vision'
                                    : isSetupGuideHero
                                        ? 'Enter the setup guide intro text shown above the device image.'
                                    : isSetupGuideIntro
                                        ? 'Enter the setup guide intro text shown above the device image.'
                                        : 'Write a short sentence or paragraph to explain this section.'}
                            />
                        </div>
                        )}
                        {section.key !== 'brand_carousel' && section.key !== 'faq' && section.key !== 'coverages' && section.key !== 'services_intro' && section.key !== 'device_logos' && section.key !== 'pricing_plans' && section.key !== 'our_content' && section.key !== 'powering_daily_life' && section.key !== 'enjoy' && section.key !== 'trial_cta' && section.key !== 'benefits' && section.key !== 'benefits_stats' && section.key !== 'steps' && section.key !== 'android_section' && section.key !== 'contact_cards' && section.key !== 'map_embed' && section.key !== 'hero_marquee_images' && section.key !== 'cta_banner' && section.key !== 'header' && !isChannelSidebar && !isBuyNowHero && (isSetupGuideHero || section.key !== 'hero' || isAboutUsHero) && section.key !== 'who_we_are' && section.key !== 'blog_header' && !isMissionVision && (
                            <div>
                                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                    {section.key === 'mission_vision'
                                        ? 'Mission image (left side)'
                                        : section.key === 'who_we_are'
                                            ? 'Left panel image'
                                        : isSetupGuideHero
                                            ? 'Device image shown in setup guide'
                                        : isSetupGuideIntro
                                            ? 'Device image shown in setup guide'
                                            : 'Image for this section'}
                                </label>
                                <div className="space-y-2">
                                    <input
                                        type="text"
                                        value={data.image}
                                        onChange={(e) => {
                                            setData('image', e.target.value);
                                            setImagePreview(e.target.value);
                                        }}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="/images/your-image.png"
                                    />
                                    <p className="text-xs text-slate-500">
                                        You can paste an image path, or upload a new image below.
                                    </p>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                            <input
                                                type="file"
                                                accept="image/jpeg,image/png"
                                                className="sr-only"
                                                onChange={handleImageUpload}
                                                disabled={uploadingImage}
                                            />
                                            {uploadingImage ? 'Uploading…' : 'Upload image from your computer'}
                                        </label>
                                        {(imagePreview || data.image) && (
                                            <div className="flex items-center gap-2">
                                                <img
                                                    src={imagePreview || data.image}
                                                    alt=""
                                                    className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                                                    onError={(e) => {
                                                        if (e.target.dataset.fallbackApplied === 'true') return;
                                                        e.target.dataset.fallbackApplied = 'true';
                                                        e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" fill="%23f8fafc"/><rect x="6" y="6" width="36" height="36" rx="6" fill="%23e2e8f0"/><text x="50%25" y="55%25" dominant-baseline="middle" text-anchor="middle" fill="%2364758b" font-size="7">No image</text></svg>';
                                                    }}
                                                />
                                                <span className="text-xs text-slate-500">Preview</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                        {false && section.key === 'who_we_are' && (
                            <div>
                                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Right panel image
                                </label>
                                <div className="space-y-2">
                                    <input
                                        type="text"
                                        value={data.secondary_image ?? ''}
                                        onChange={(e) => {
                                            setData('secondary_image', e.target.value);
                                            setSecondaryImagePreview(e.target.value);
                                        }}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                        placeholder="/images/person.png"
                                    />
                                    <div className="flex flex-wrap items-center gap-3">
                                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                            <input
                                                type="file"
                                                accept="image/jpeg,image/png"
                                                className="sr-only"
                                                onChange={handleSecondaryImageUpload}
                                                disabled={uploadingImage}
                                            />
                                            {uploadingImage ? 'Uploading…' : 'Upload right panel image'}
                                        </label>
                                        {(secondaryImagePreview || data.secondary_image) && (
                                            <div className="flex items-center gap-2">
                                                <img
                                                    src={secondaryImagePreview || data.secondary_image}
                                                    alt=""
                                                    className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                    }}
                                                />
                                                <span className="text-xs text-slate-500">Preview</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                        {/* Hide button text/link for Channel List page */}
                        {section.key !== 'brand_carousel' && section.key !== 'faq' && section.key !== 'services_intro' && section.key !== 'device_logos' && section.key !== 'pricing_plans' && section.key !== 'our_content' && section.key !== 'powering_daily_life' && section.key !== 'enjoy' && section.key !== 'trial_cta' && section.key !== 'benefits' && section.key !== 'benefits_stats' && section.key !== 'steps' && section.key !== 'android_section' && section.key !== 'contact_cards' && section.key !== 'map_embed' && section.key !== 'hero_marquee_images' && !isBuyNowHero && page?.slug !== 'channel-list' && !isSetupGuideIntro && !isSetupGuideHero && !isAboutUsHero && section.key !== 'who_we_are' && section.key !== 'blog_header' && !isMissionVision && (
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Button text (optional)
                                </label>
                                <input
                                    type="text"
                                    value={data.button_text}
                                    onChange={(e) => setData('button_text', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder="For example: Learn more, Contact us, Buy now"
                                />
                            </div>
                            <div>
                                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-500">
                                    Button link (optional)
                                </label>
                                <input
                                    type="text"
                                    value={data.button_url}
                                    onChange={(e) => setData('button_url', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                                    placeholder="Where the button should go, e.g. /contact or /buy-now"
                                />
                            </div>
                        </div>
                        )}
                        <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                            <button
                                type="button"
                                onClick={() => setEditingSection(null)}
                                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-700 disabled:opacity-60"
                            >
                                {processing ? 'Saving…' : 'Save section'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="rounded-xl bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100/80 px-4 py-4 min-h-[6rem]">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                            {summaryImage && (
                                <div className="shrink-0">
                                    <img
                                        src={summaryImage}
                                        alt=""
                                        className="h-16 w-16 rounded-lg border border-slate-200 object-cover"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                        }}
                                    />
                                </div>
                            )}
                            <div className="min-w-0 space-y-1">
                                {summaryTitle && (
                                    <p className="truncate text-sm font-semibold text-slate-800">
                                        {summaryTitle}
                                    </p>
                                )}
                                {summaryText && (
                                    <p className="line-clamp-2 text-sm text-slate-600">
                                        {summaryText}
                                    </p>
                                )}
                                {summaryMeta && (
                                    <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                        <span>{summaryMeta}</span>
                                    </div>
                                )}
                                {!summaryTitle && !summaryText && !summaryMeta && (
                                    <p className="text-xs text-slate-500">
                                        Content ready to edit. Click “Edit content” to update this section.
                                    </p>
                                )}
                                {!isEditing && (
                                    <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">
                                        Click “Edit content” to make changes
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
