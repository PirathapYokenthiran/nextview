import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';
import SiteLayout from '@/Layouts/SiteLayout';
import SiteLogo from '@/Components/SiteLogo';
import { MotionSection, MotionHero, MotionHeroItem, MotionReveal, MotionColumn, MotionStagger, MotionStaggerItem } from '@/Components/motion';
import { normalizeHeroMarquee } from '@/utils/heroMarquee';
import { getSiteName } from '@/utils/site';

function CheckIcon({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
    );
}

const benefitsIcons = {
    satellite: (className) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21 12 13.5H3.75z" />
        </svg>
    ),
    wifi: (className) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.662c5.047-5.048 13.233-5.048 18.28 0" />
        </svg>
    ),
    clock: (className) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
    shield: (className) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
        </svg>
    ),
    tv: (className) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-4m0 0l-2 2m2-2l2 2" />
        </svg>
    ),
    tag: (className) => (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318a2.25 2.25 0 00.659 1.59l8.25 8.25a2.25 2.25 0 003.182 0l4.318-4.318a2.25 2.25 0 000-3.182l-8.25-8.25a2.25 2.25 0 00-1.59-.659H9.568z" />
        </svg>
    ),
};
const benefitsList = [
    { icon: 'satellite', title: 'Top Rated Channels', desc: 'Enjoy Top rated TV channels with the best streaming experience.' },
    { icon: 'wifi', title: 'Fast Connected', desc: 'Once you sign up. You get access instantly with same login credentials.' },
    { icon: 'clock', title: 'Support 24/7', desc: 'Get a 24 hours 7 days a week Technical Support.' },
    { icon: 'shield', title: 'Privacy & Security', desc: 'With one time payments and 256-Bit encryption module. Your minimal data is safe.' },
    { icon: 'tv', title: 'DIY Installations', desc: 'No need "Tech Savvy". You just download the app on your TV and you could tell what to do.' },
    { icon: 'tag', title: 'Best Pricing Plans', desc: 'You will not find a second place to save the money with such Quality Standards.' },
];
const benefitsStats = [
    { target: 5, label: 'YEARS OF EXPERIENCE', format: (n) => Math.round(n) + '+' },
    { target: 100, label: 'BANDWIDTH CAPACITY', format: (n) => Math.round(n) + 'GB' },
    { target: 1000, label: 'TV CHANNELS', format: (n) => (n >= 1000 ? '1K' : String(Math.round(n))) },
    { target: 99, label: 'UPTIME GUARANTEE', format: (n) => Math.round(n) + '%' },
    { target: 50000, label: 'SATISFIED CLIENTS', format: (n) => (n >= 1000 ? Math.round(n / 1000) + 'K+' : Math.round(n) + '+') },
];

const faqItems = [
    { q: 'What Devices Are Supported for Vbox TV?', a: 'Smart TVs (Samsung, LG, etc.), Streaming Devices (Firestick, Roku, Chromecast, NVIDIA Shield), Mobile Devices (Android, iOS), Computers (Windows, Mac), Gaming Consoles (PlayStation, Xbox).' },
    { q: 'Do I Need Technical Skills to Set Up IPTV?', a: 'No. Our IPTV service is designed to be user-friendly. You can download the app on your TV and follow simple on-screen steps. We also provide step-by-step guides and support if you need help.' },
    { q: 'How Can I Get Technical Support for IPTV?', a: 'We offer 24/7 technical support. You can reach us via phone, email, or live chat. Our team is ready to help with setup, troubleshooting, and any questions about your service.' },
    { q: 'What Channels Are Included in Your IPTV Service?', a: 'Our service includes 1000+ channels in FHD, including local news, sports, entertainment, and international content. You also get access to thousands of movies and VOD titles.' },
    { q: 'Can I Watch Live Sports on IPTV?', a: 'Yes. We include popular sports channels and PPV events so you can watch live sports, matches, and major tournaments in high quality.' },
];

const defaultPricingPlanCards = [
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

function HeroRowMarquee({ reverse = false, rowId, pageSections }) {
    const marquee = normalizeHeroMarquee(pageSections?.hero_marquee_images || {});
    const rowKey = rowId === 1 ? 'row1' : rowId === 2 ? 'row2' : 'row3';
    const images = marquee[rowKey];
    const slideCount = rowId === 2 ? 10 : 10;
    const content = [...Array(slideCount)].map((_, i) => (
        <div
            key={i}
            className="hero-slide"
            style={{ backgroundImage: `url(${images[i % images.length]})` }}
        />
    ));
    return (
        <div className="hero-row-track">
            <div
                key={rowId}
                className={`hero-row-strip ${reverse ? 'animate-hero-scroll-right' : 'animate-hero-scroll-left'}`}
                style={{ width: '333.33%' }}
            >
                {content}
            </div>
        </div>
    );
}

export default function Welcome({ pageSections = {} }) {
    const { settings = {} } = usePage().props;
    const siteName = getSiteName(settings);
    const footerText = settings.footer_text ?? 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!';
    const contactPhone = settings.contact_phone ?? '+ 44 7473 445957';
    const [searchQuery, setSearchQuery] = useState('');
    const [openFaq, setOpenFaq] = useState(0);
    const enjoyCarouselRef = useRef(null);
    const benefitsStatsRef = useRef(null);
    const [statsValues, setStatsValues] = useState([0, 0, 0, 0, 0]);
    const [statsAnimated, setStatsAnimated] = useState(false);
    const heroButtonText = (pageSections.hero?.ctaText ?? pageSections.hero?.linkText ?? '').trim();
    const heroButtonUrl = (pageSections.hero?.ctaUrl ?? pageSections.hero?.linkUrl ?? '').trim();
    const hasHeroButton = heroButtonText !== '' && heroButtonUrl !== '';
    const heroButtonIsExternal = /^https?:\/\//i.test(heroButtonUrl);
    const defaultDeviceLogos = [
        { src: '/images/android.png', alt: 'Android' },
        { src: '/images/windows.png', alt: 'Windows' },
        { src: '/images/ios.png', alt: 'iOS' },
        { src: '/images/mac.png', alt: 'macOS' },
        { src: '/images/smarttv.png', alt: 'Smart TV' },
        { src: '/images/linux.png', alt: 'Linux' },
        { src: '/images/web-os.png', alt: 'LG webOS' },
    ];
    const rawDeviceLogos = pageSections.device_logos?.logos;
    const deviceLogos = (Array.isArray(rawDeviceLogos) ? rawDeviceLogos : defaultDeviceLogos)
        .filter((logo) => typeof logo?.src === 'string' && logo.src.trim() !== '');
    const rawPricingCards = pageSections.pricing_plans?.cards;
    const pricingPlanCards = Array.from({ length: 4 }, (_, index) => {
        if (Array.isArray(rawPricingCards) && rawPricingCards[index]) {
            return rawPricingCards[index];
        }
        return defaultPricingPlanCards[index];
    });
    const ourContentSection = pageSections.our_content ?? {};
    const ourContentLabel = (ourContentSection.label ?? 'Our Content').trim();
    const ourContentTitle = (ourContentSection.title ?? 'More to Stream').trim();
    const ourContentParagraph1 = (ourContentSection.body ?? ourContentSection.description ?? '').trim()
        || 'With our large and comprehensive collection of TV channels, never miss your favorite sports games and TV shows. You can be the first to see your new episode.';
    const ourContentParagraph2 = (ourContentSection.paragraph2 ?? '').trim()
        || 'Watch exclusive sports channels every week. Get top-rated TV customer service. Bundle your favorite services.';
    const ourContentList = (Array.isArray(ourContentSection.list) ? ourContentSection.list : ['500 indian channels 4K', '500K new and old movies'])
        .map((line) => String(line ?? '').trim())
        .filter((line) => line !== '');
    const ourContentImage = (ourContentSection.image ?? '/images/our-content-vbox.png').trim() || '/images/our-content-vbox.png';
    const ourContentButtonText = (ourContentSection.ctaText ?? ourContentSection.linkText ?? 'View Content List').trim() || 'View Content List';
    const ourContentButtonUrl = (ourContentSection.ctaUrl ?? ourContentSection.linkUrl ?? '/about-us').trim() || '/about-us';
    const ourContentButtonIsExternal = /^https?:\/\//i.test(ourContentButtonUrl);
    const enjoySection = pageSections.enjoy ?? {};
    const defaultEnjoyImages = Array.from({ length: 12 }, () => '/images/venom.jpg');
    const enjoyLabel = (enjoySection.label ?? enjoySection.name ?? 'Enjoy Your Time').trim() || 'Enjoy Your Time';
    const enjoyTitle = (enjoySection.title ?? enjoySection.headline ?? 'Enjoy watching now Movies, Series, Shows, Serial, Anime and More').trim()
        || 'Enjoy watching now Movies, Series, Shows, Serial, Anime and More';
    const enjoySubtitle = (enjoySection.subtitle ?? enjoySection.description ?? 'Everything you need to enjoy your time').trim()
        || 'Everything you need to enjoy your time';
    const enjoyButtonText = (enjoySection.ctaText ?? enjoySection.linkText ?? 'Get It Now').trim() || 'Get It Now';
    const enjoyButtonUrl = (enjoySection.ctaUrl ?? enjoySection.linkUrl ?? '/buy-now').trim() || '/buy-now';
    const enjoyButtonIsExternal = /^https?:\/\//i.test(enjoyButtonUrl);
    const enjoyImages = (Array.isArray(enjoySection.images) && enjoySection.images.length > 0 ? enjoySection.images : defaultEnjoyImages)
        .map((img) => String(img ?? '').trim())
        .filter(Boolean);
    const trialCtaSection = pageSections.trial_cta ?? {};
    const trialLabel = (trialCtaSection.label ?? trialCtaSection.name ?? 'TRIAL').trim() || 'TRIAL';
    const trialTitle = (trialCtaSection.title ?? trialCtaSection.headline ?? "Start now. Don't hesitate to test our service").trim()
        || "Start now. Don't hesitate to test our service";
    const trialSubtitle = (trialCtaSection.subtitle ?? trialCtaSection.description ?? 'Test account. Get full access to all channels and VOD').trim()
        || 'Test account. Get full access to all channels and VOD';
    const trialPricePrefix = (trialCtaSection.pricePrefix ?? 'free').trim() || 'free';
    const trialPriceSuffix = (trialCtaSection.priceSuffix ?? '/ 1 Days').trim() || '/ 1 Days';
    const trialPriceNote = (trialCtaSection.priceNote ?? '1 Days Test Satisfied').trim() || '1 Days Test Satisfied';
    const trialPrimaryButtonText = (trialCtaSection.ctaText ?? trialCtaSection.linkText ?? 'Test Now Our Service').trim() || 'Test Now Our Service';
    const trialPrimaryButtonUrl = (trialCtaSection.ctaUrl ?? trialCtaSection.linkUrl ?? '/buy-now').trim() || '/buy-now';
    const trialPrimaryIsExternal = /^https?:\/\//i.test(trialPrimaryButtonUrl);
    const trialSecondaryButtonText = (trialCtaSection.secondaryCtaText ?? 'Call: +44 7473445957 For Any Enquiry').trim()
        || 'Call: +44 7473445957 For Any Enquiry';
    const trialSecondaryButtonUrl = (trialCtaSection.secondaryCtaUrl ?? 'tel:+447473445957').trim() || 'tel:+447473445957';
    const trialSecondaryIsExternal = /^https?:\/\//i.test(trialSecondaryButtonUrl);
    const trialBackgroundImage = (trialCtaSection.backgroundImage ?? trialCtaSection.image ?? '/images/services.png').trim() || '/images/services.png';
    const trialShapeImage = (trialCtaSection.shapeImage ?? trialCtaSection.secondary_image ?? '/images/shape.png').trim() || '/images/shape.png';
    const benefitsSection = pageSections.benefits ?? {};
    const benefitsLabel = (benefitsSection.label ?? benefitsSection.name ?? 'Benefits').trim() || 'Benefits';
    const benefitsTitle = (benefitsSection.title ?? benefitsSection.headline ?? 'Only benefits').trim() || 'Only benefits';
    const benefitsImage = (benefitsSection.image ?? '/images/benefits.png').trim() || '/images/benefits.png';
    const benefitsBadgeLabel = (benefitsSection.badgeLabel ?? 'Experience of').trim() || 'Experience of';
    const benefitsBadgeValue = (benefitsSection.badgeValue ?? '10 Yrs').trim() || '10 Yrs';
    const benefitsItems = (Array.isArray(benefitsSection.items) && benefitsSection.items.length > 0
        ? benefitsSection.items
        : benefitsList);

    const defaultStatFormats = [
        (n) => Math.round(n) + '+',
        (n) => Math.round(n) + 'GB',
        (n) => (n >= 1000 ? '1K' : String(Math.round(n))),
        (n) => Math.round(n) + '%',
        (n) => (n >= 1000 ? Math.round(n / 1000) + 'K+' : Math.round(n) + '+'),
    ];
    const effectiveBenefitsStats = ((pageSections.benefits_stats?.stats) || benefitsStats).slice(0, 5).map((s, i) => {
        const displayValue = String(s?.displayValue ?? s?.display_value ?? '').trim();
        const fallbackFormat = defaultStatFormats[i] || ((n) => String(Math.round(n)));
        return {
            target: s.target,
            label: s.label,
            displayValue,
            format: displayValue ? (() => displayValue) : fallbackFormat,
        };
    });

    useEffect(() => {
        const el = enjoyCarouselRef.current;
        if (!el) return;
        const step = () => {
            const max = el.scrollWidth - el.clientWidth;
            if (max <= 0) return;
            const next = el.scrollLeft + el.clientWidth;
            el.scrollTo({ left: next > max ? 0 : next, behavior: 'smooth' });
        };
        const id = setInterval(step, 4000);
        return () => clearInterval(id);
    }, []);

    useEffect(() => {
        const el = benefitsStatsRef.current;
        if (!el || statsAnimated) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries[0].isIntersecting) return;
                setStatsAnimated(true);
                const duration = 2000;
                const start = performance.now();
                const easeOutCubic = (t) => 1 - (1 - t) ** 3;
                const tick = (now) => {
                    const elapsed = now - start;
                    const progress = Math.min(1, elapsed / duration);
                    const eased = easeOutCubic(progress);
                    setStatsValues(effectiveBenefitsStats.map((s) => s.target * eased));
                    if (progress < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
            },
            { threshold: 0.2, rootMargin: '0px' }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [statsAnimated]);

    return (
        <>
            <Head title={`Home - ${siteName}`} />
            <SiteLayout>
                {/* ========== HERO ========== */}
            <section className="relative min-h-[70vh] flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute left-0 right-0 top-0 h-1/3 overflow-hidden">
                    <HeroRowMarquee rowId={1} reverse={false} pageSections={pageSections} />
                </div>
                <div className="absolute left-0 right-0 top-1/3 h-1/3 overflow-hidden">
                    <HeroRowMarquee rowId={2} reverse pageSections={pageSections} />
                </div>
                <div className="absolute left-0 right-0 top-2/3 h-1/3 overflow-hidden">
                    <HeroRowMarquee rowId={3} reverse={false} pageSections={pageSections} />
                </div>

                <MotionHero className="relative z-10 mx-auto w-full px-4 py-20 text-center">
                    <MotionHeroItem>
                    <p className="mx-auto mt-20 w-full max-w-4xl text-center text-lg text-[rgb(238,224,146)]">
                        {pageSections.hero?.label ?? 'FAST TV CONNECTION'}
                    </p>
                    </MotionHeroItem>
                    <MotionHeroItem>
                    <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-lg md:text-5xl lg:text-6xl">
                        {(pageSections.hero?.title ?? 'Enjoy Top Quality Streaming\nWith Vbox').split('\n').map((line, i) => (
                            <span key={i}>{line}{i === 0 ? <br /> : null}</span>
                        ))}
                    </h1>
                    </MotionHeroItem>
                    <MotionHeroItem>
                    <p className="mx-auto mt-8 w-full max-w-4xl text-center text-lg text-white/90">
                        {pageSections.hero?.subtitle ?? 'Includes all your favorite channels with local news, live sports, weather,'}
                    </p>
                    </MotionHeroItem>
                    <MotionHeroItem>
                    <div className="mx-auto mt-10 flex w-full max-w-4xl items-center gap-2 overflow-hidden rounded-full border border-white/5 bg-black/40 p-1.5 shadow-xl backdrop-blur-md">
                        <input
                            type="text"
                            placeholder={pageSections.hero?.searchPlaceholder ?? 'Search your content here'}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="min-w-0 flex-1 border-0 bg-transparent px-5 py-3.5 text-white placeholder-white/50 outline-none focus:border-0 focus:outline-none focus:ring-0"
                        />
                        <button className="shrink-0 rounded-full bg-vbox-red px-6 py-3 font-semibold text-white transition hover:bg-vbox-red-bright">
                            Search Now
                        </button>
                    </div>
                    </MotionHeroItem>
                    <MotionHeroItem>
                    <ul className="mx-auto mt-8 grid w-full max-w-4xl grid-cols-2 gap-6 text-white/90">
                        {((pageSections.hero?.checklist) || ['Connect several devices at once,', '1000 indian channels FHD', '1000K new and old movies']).map((text, i) => (
                            <li
                                key={i}
                                className={i === 2 ? 'col-span-2 flex items-center justify-center gap-2' : `flex items-center gap-2 ${i === 0 ? 'justify-self-end' : 'justify-self-start'}`}
                            >
                                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 border-vbox-teal-light bg-transparent text-vbox-teal-light">
                                    <CheckIcon className="h-4 w-4" />
                                </span>
                                <span>{text}</span>
                            </li>
                        ))}
                    </ul>
                    </MotionHeroItem>
                    {hasHeroButton && (
                        <MotionHeroItem>
                        <div className="mt-8 flex justify-center">
                            {heroButtonIsExternal ? (
                                <a
                                    href={heroButtonUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center rounded-full bg-vbox-red px-7 py-3 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                                >
                                    {heroButtonText}
                                </a>
                            ) : (
                                <Link
                                    href={heroButtonUrl}
                                    className="inline-flex items-center rounded-full bg-vbox-red px-7 py-3 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                                >
                                    {heroButtonText}
                                </Link>
                            )}
                        </div>
                        </MotionHeroItem>
                    )}
                </MotionHero>
                {/* Device compatibility - full width, reduced gap */}
                <MotionHero className="relative z-10 w-full px-4 py-6">
                    <div className="mx-auto flex w-full flex-wrap items-center justify-center gap-4 py-4 md:gap-0">
                        {deviceLogos.map((logo, i) => (
                            <MotionHeroItem key={i} className="flex h-24 w-52 items-center justify-center overflow-hidden transition hover:scale-105 hover:bg-white/15" aria-label={logo.alt}>
                                <img src={logo.src} alt={logo.alt} className="h-24 w-24 object-contain" />
                            </MotionHeroItem>
                        ))}
                    </div>
                </MotionHero>
            </section>

            {/* ========== WHO WE ARE ========== */}
            <MotionSection id="about" variant="none" className="bg-vbox-dark-maroon py-16 lg:py-24 relative overflow-hidden">
                <div className="mx-auto w-full px-4 lg:px-8">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

                        {/* Left: text content */}
                        <MotionColumn from="left" className="flex flex-col gap-8">
                            <div className="flex-1">
                                <p className="text-xs font-semibold uppercase tracking-wider text-vbox-red">{pageSections.who_we_are?.label ?? 'Who We Are'}</p>
                                <h2 className="mt-2 text-2xl font-bold leading-tight text-white lg:text-3xl">
                                    {(() => {
                                        const t = pageSections.who_we_are?.title ?? 'We are proud to offer the best vbox tv subscriptions';
                                        const idx = t.toLowerCase().indexOf('vbox tv subscriptions');
                                        if (idx === -1) return t;
                                        return <>{t.slice(0, idx)}<span className="text-white/95">vbox tv subscriptions</span></>;
                                    })()}
                                </h2>
                                <p className="mt-4 text-sm text-white/90">
                                    {pageSections.who_we_are?.body ?? 'Our Best TV subscriptions offer high-quality streaming, with no buffering or lagging. You can easily navigate through channels using our user-friendly interface and enjoy a seamless experience.'}
                                </p>
                                <div className="mt-6 grid grid-cols-1 gap-20 lg:grid-cols-2 lg:items-start">
                                    <ul className="space-y-4">
                                        {(pageSections.who_we_are?.list ?? ['Connect several devices at once', 'Gig download speeds available everywhere', 'Wall-to-wall wifi connection']).map((text, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm text-white/90">
                                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                                    <CheckIcon className="h-3 w-3" />
                                                </span>
                                                <span>{text}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="lg:border-l lg:border-white/20 lg:pl-8">
                                        <p className="text-base font-medium" style={{ color: '#4285F4' }}>
                                            G<span style={{ color: '#EA4335' }}>o</span><span style={{ color: '#FBBC05' }}>o</span><span style={{ color: '#4285F4' }}>g</span><span style={{ color: '#34A853' }}>l</span><span style={{ color: '#EA4335' }}>e</span>
                                        </p>
                                        <p className="mt-2 flex items-center gap-2">
                                            <span className="text-xl font-bold text-white">4.6</span>
                                            <span className="text-amber-400 text-sm" aria-hidden>★★★★★</span>
                                        </p>
                                        <p className="mt-1 text-xs text-white/60">Based on 40 reviews</p>
                                        <p className="mt-3 text-[10px] text-white/50">
                                            powered by <span style={{ color: '#4285F4' }}>G</span><span style={{ color: '#EA4335' }}>o</span><span style={{ color: '#FBBC05' }}>o</span><span style={{ color: '#4285F4' }}>g</span><span style={{ color: '#34A853' }}>l</span><span style={{ color: '#EA4335' }}>e</span>
                                        </p>
                                    </div>
                                </div>
                                <Link
                                    href={pageSections.who_we_are?.ctaUrl ?? '/contact'}
                                    className="mt-8 inline-block rounded-lg bg-vbox-red px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                                >
                                    {pageSections.who_we_are?.ctaText ?? 'Subscribe Now'}
                                </Link>
                            </div>
                        </MotionColumn>

                        {/* Right: invisible spacer so the grid column still exists */}
                        <div className="hidden lg:block" />

                    </div>
                </div>

                {/* Image panels: absolutely pinned to bottom-right of the section */}
                <MotionColumn from="right" delay={0.1} className="absolute bottom-0 right-0 hidden lg:flex items-end gap-4 w-1/2 pr-8 max-w-[calc(50%-2rem)]">

                    {/* Left image panel: TV remote */}
                    <div className="relative overflow-visible flex-1">
                        {/* Yellow card: floats above the panel */}
                        <div className="about-stat-card absolute -top-24 right-3 bg-[#F2F0B0] px-4 py-3 text-vbox-dark shadow-lg z-10 lg:right-0">
                            <p className="text-xs font-bold uppercase tracking-widest leading-tight">
                                Active<br />Subscription
                            </p>
                            <p className="mt-1 text-2xl font-extrabold lg:text-3xl">5.3K</p>
                        </div>

                        {/* Panel: rounded top only, bottom flush with section */}
                        <div className="relative overflow-hidden rounded-t-xl h-72 lg:h-80">
                            <div
                                className="absolute inset-0 bg-cover bg-center bg-no-repeat rounded-t-xl shadow-2xl ring-2 ring-white/10"
                                style={{ backgroundImage: `url(${pageSections.who_we_are?.image2 ?? '/images/remote.png'})` }}
                            />
                            {/* Teal card: vertically centered on left edge */}
                            <div className="about-stat-card absolute left-4 top-0 bg-[#9FE1C8] px-4 py-3 text-vbox-dark shadow-lg z-10 lg:left-12 lg:top-0">
                                <p className="text-xs font-bold uppercase tracking-widest leading-tight">
                                    Five Star<br />Reviews
                                </p>
                                <p className="mt-1 text-2xl font-extrabold lg:text-3xl">1000K</p>
                            </div>
                        </div>
                    </div>

                    {/* Right image panel: theater — taller, right edge flush with section */}
                    <div className="relative overflow-hidden rounded-t-xl flex-1 h-96 lg:h-[28rem]">
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url(${pageSections.who_we_are?.image3 ?? '/images/person.png'})` }}
                        />
                    </div>

                </MotionColumn>
            </MotionSection>

            {/* ========== PRICING PLANS ========== */}
            <MotionSection id="pricing" variant="none" className="relative border-t border-white/5 bg-vbox-dark-maroon py-12 lg:py-16 overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(80,135,121,0.06),transparent)]" aria-hidden />
                <div className="relative mx-auto w-full px-4 lg:px-8">
                    <MotionReveal variant="fadeIn">
                    <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-vbox-red-orange">
                        {pageSections.pricing_plans?.label ?? 'Pricing Plans'}
                    </p>
                    <h2 className="mt-1.5 text-center text-2xl font-bold tracking-tight text-white lg:text-3xl">
                        {pageSections.pricing_plans?.title ?? 'Our Affordable Pricing Plans'}
                    </h2>
                    </MotionReveal>
                    <MotionStagger speed="cards" className="mx-auto mt-8 grid max-w-[1380px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                        {pricingPlanCards.map((card, index) => {
                            const features = Array.isArray(card?.features) ? card.features.filter((f) => typeof f === 'string' && f.trim() !== '') : [];
                            const featureList = features.length > 0 ? features : defaultPricingPlanCards[index]?.features ?? [];
                            const buttonUrl = (card?.buttonUrl ?? '').trim() || '/contact';
                            const buttonText = (card?.buttonText ?? '').trim() || 'Contact Us';
                            const planTitle = (card?.planTitle ?? '').trim() || defaultPricingPlanCards[index]?.planTitle || '';
                            const planSubtitle = (card?.planSubtitle ?? '').trim() || defaultPricingPlanCards[index]?.planSubtitle || '';
                            const badge = (card?.badge ?? '').trim() || 'Any Device';
                            const hasTopImageField = typeof card?.deviceImage === 'string';
                            const topImage = hasTopImageField
                                ? card.deviceImage.trim()
                                : (defaultPricingPlanCards[index]?.deviceImage || '');
                            const hasBackgroundImageField = typeof card?.backgroundImage === 'string';
                            const backgroundImage = hasBackgroundImageField
                                ? card.backgroundImage.trim()
                                : (defaultPricingPlanCards[index]?.backgroundImage || '/images/person.png');
                            const buttonIsExternal = /^https?:\/\//i.test(buttonUrl);

                            return (
                                <MotionStaggerItem key={`${planTitle}-${index}`} variant="scaleIn" className="mx-auto flex w-full max-w-[310px] flex-col overflow-hidden rounded-md border border-black/40 bg-transparent shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition hover:border-black/60">
                                    <div className="bg-[#5e9d8f] py-2 text-center text-sm font-semibold text-white">{badge}</div>
                                    <div className="relative flex min-h-[470px] flex-1 flex-col">
                                        {backgroundImage !== '' ? (
                                            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover' }} />
                                        ) : (
                                            <div className="absolute inset-0 bg-[#1a1a24]" />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/78" />
                                        <div className="relative flex flex-1 flex-col p-4">
                                            {topImage !== '' && (
                                                <div className="mx-auto mt-3 flex h-[88px] w-full items-center justify-center">
                                                    <img src={topImage} alt="" className="h-[88px] w-[200px] object-contain drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)]" />
                                                </div>
                                            )}
                                            <div className={`${topImage !== '' ? 'pt-5' : 'pt-24'} text-center`}>
                                                <p className="whitespace-nowrap text-[42px] font-extrabold leading-none tracking-tight text-[#ff2d2d] drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] lg:text-[46px]">
                                                    {planTitle}
                                                </p>
                                                <p className="mt-1 text-[24px] font-semibold leading-none text-white/95">
                                                    {planSubtitle}
                                                </p>
                                            </div>
                                            <div className="mt-4 rounded-md bg-black/35 px-3 py-2.5">
                                                <ul className="space-y-1.5">
                                                    {featureList.map((feature, featureIndex) => (
                                                        <li key={`${feature}-${featureIndex}`} className="flex items-center justify-between gap-2 rounded-md bg-black/45 px-2.5 py-1.5 text-[15px] font-medium text-white/90">
                                                            <span className="truncate">{feature}</span>
                                                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#57c6af] text-[#57c6af]">
                                                                <CheckIcon className="h-2.5 w-2.5" />
                                                            </span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div className="mt-auto pt-4 text-center">
                                                {buttonIsExternal ? (
                                                    <a href={buttonUrl} target="_blank" rel="noreferrer" className="inline-flex min-w-[140px] items-center justify-center rounded-md bg-[#35ea34] px-6 py-2.5 text-lg font-bold text-black transition hover:bg-[#41f240]">
                                                        {buttonText}
                                                    </a>
                                                ) : (
                                                    <Link href={buttonUrl} className="inline-flex min-w-[140px] items-center justify-center rounded-md bg-[#35ea34] px-6 py-2.5 text-lg font-bold text-black transition hover:bg-[#41f240]">
                                                        {buttonText}
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </MotionStaggerItem>
                            );
                        })}
                    </MotionStagger>
                </div>
            </MotionSection>

            {/* ========== OUR CONTENT / MORE TO STREAM ========== */}
            <MotionSection id="content" variant="none" className="relative border-t border-white/10 bg-vbox-dark-maroon py-16 lg:py-24 overflow-hidden">
                <div className="relative mx-auto w-full px-4 lg:px-8">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12 lg:items-center">
                        {/* Left: content image */}
                        <MotionColumn from="left" className="relative order-2 lg:order-1">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                                <div
                                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                                    style={{ backgroundImage: `url(${ourContentImage})` }}
                                />
                                <div className="absolute left-0 top-0 h-24 w-24 rounded-tl-xl bg-[#c1a86a] opacity-90 lg:h-28 lg:w-28" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} aria-hidden />
                                <div className="absolute left-8 top-4 h-20 w-20 rounded-lg bg-[#c97a7a] opacity-90 lg:left-10 lg:top-6 lg:h-24 lg:w-24" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} aria-hidden />
                            </div>
                        </MotionColumn>

                        {/* Right: text content + CTA */}
                        <MotionColumn from="right" delay={0.08} className="order-1 lg:order-2">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vbox-red">{ourContentLabel}</p>
                            <h2 className="mt-1.5 text-2xl font-bold leading-tight text-white lg:text-3xl">{ourContentTitle}</h2>
                            <p className="mt-4 text-sm text-white/90 leading-relaxed">{ourContentParagraph1}</p>
                            <p className="mt-3 text-sm text-white/90 leading-relaxed">{ourContentParagraph2}</p>
                            <ul className="mt-5 space-y-2.5">
                                {ourContentList.map((item, index) => (
                                    <li key={`${item}-${index}`} className="flex items-center gap-2.5 text-sm text-white/90">
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                            <CheckIcon className="h-3 w-3" />
                                        </span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            {ourContentButtonIsExternal ? (
                                <a
                                    href={ourContentButtonUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-6 inline-block rounded-lg bg-vbox-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                                >
                                    {ourContentButtonText}
                                </a>
                            ) : (
                                <Link
                                    href={ourContentButtonUrl}
                                    className="mt-6 inline-block rounded-lg bg-vbox-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                                >
                                    {ourContentButtonText}
                                </Link>
                            )}
                        </MotionColumn>
                    </div>
                </div>
            </MotionSection>

            {/* ========== ENJOY YOUR TIME ========== */}
            <MotionSection id="enjoy" variant="none" className="border-t border-white/10 bg-vbox-dark-maroon py-16 lg:py-20">
                <div className="mx-auto w-full px-4 lg:px-8">
                    <MotionReveal variant="reveal">
                    <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{enjoyLabel}</p>
                    <h2 className="mt-2 text-center text-2xl font-bold leading-tight text-white lg:text-3xl">
                        {enjoyTitle}
                    </h2>
                    </MotionReveal>
                    <MotionReveal variant="softZoom" delay={0.08} className="mt-10 -mx-4 lg:mx-0 w-full">
                        <div
                            ref={enjoyCarouselRef}
                            className="enjoy-carousel flex gap-4 overflow-x-auto overflow-y-hidden scroll-smooth"
                            style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                            {enjoyImages.map((src, i) => (
                                <div
                                    key={`${src}-${i}`}
                                    className="enjoy-card flex-shrink-0 rounded-2xl overflow-hidden bg-white/5 shadow-lg"
                                    style={{ scrollSnapAlign: 'start', width: 'calc(50% - 0.5rem)', minWidth: '120px' }}
                                >
                                    <div className="aspect-[3/4] w-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${src})` }} />
                                </div>
                            ))}
                        </div>
                    </MotionReveal>
                    <MotionReveal variant="fadeUp" delay={0.12}>
                    <p className="mt-8 text-center text-sm text-white/80">{enjoySubtitle}</p>
                    <div className="mt-6 flex justify-center">
                        {enjoyButtonIsExternal ? (
                            <a
                                href={enjoyButtonUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block rounded-lg bg-vbox-red px-8 py-3.5 text-base font-semibold text-white transition hover:bg-vbox-red-bright"
                            >
                                {enjoyButtonText}
                            </a>
                        ) : (
                            <Link
                                href={enjoyButtonUrl}
                                className="inline-block rounded-lg bg-vbox-red px-8 py-3.5 text-base font-semibold text-white transition hover:bg-vbox-red-bright"
                            >
                                {enjoyButtonText}
                            </Link>
                        )}
                    </div>
                    </MotionReveal>
                </div>
            </MotionSection>
            <style>{`
                @media (min-width: 640px) { .enjoy-card { width: calc(33.333% - 0.5rem) !important; min-width: 140px; } }
                @media (min-width: 768px) { .enjoy-card { width: calc(25% - 0.6rem) !important; min-width: 150px; } }
                @media (min-width: 1024px) { .enjoy-card { width: calc((100% - 3rem) / 6) !important; min-width: 0; } }
                .enjoy-carousel::-webkit-scrollbar { display: none; }
            `}</style>

            {/* ========== CTA – Trial hero (image style) ========== */}
            <MotionSection variant="none" className="relative border-t border-white/10 min-h-[420px] overflow-hidden bg-vbox-maroon">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: `url(${trialBackgroundImage})` }}
                />
                <div className="absolute inset-0 bg-black/35" aria-hidden />
                <div
                    className="absolute left-0 top-0 bottom-0 w-full max-w-[72%] pointer-events-none"
                    style={{ background: 'linear-gradient(to right, rgba(55, 30, 30, 0.62), transparent)' }}
                    aria-hidden
                />
                <div
                    className="absolute right-4 top-0 bottom-5 w-full max-w-[40%] bg-no-repeat bg-right bg-contain pointer-events-none mix-blend-screen"
                    style={{ backgroundImage: `url(${trialShapeImage})` }}
                    aria-hidden
                />
                <MotionColumn from="left" className="relative z-10 mx-auto flex min-h-[420px] w-full max-w-7xl flex-col justify-center px-4 py-16 text-left lg:px-8 lg:max-w-[55%] lg:ml-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-vbox-red">{trialLabel}</p>
                    <h2 className="mt-2 text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl">
                        {trialTitle}
                    </h2>
                    <p className="mt-3 text-base text-white/90">
                        {trialSubtitle}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-black bg-white text-black" aria-hidden>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2 6h20v12H2V6z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 20h8" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v2M10 2h4M7 2l1 2M17 2l-1 2" />
                            </svg>
                        </span>
                        <div>
                            <p className="flex items-baseline gap-1.5">
                                <span className="text-2xl font-bold text-vbox-red md:text-3xl">{trialPricePrefix}</span>
                                <span className="text-base font-normal text-white/80">{trialPriceSuffix}</span>
                            </p>
                            <p className="mt-0.5 text-sm text-white/80">{trialPriceNote}</p>
                        </div>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        {trialPrimaryIsExternal ? (
                            <a
                                href={trialPrimaryButtonUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block rounded-lg bg-vbox-red px-8 py-3.5 font-semibold text-white transition hover:bg-vbox-red-bright"
                            >
                                {trialPrimaryButtonText}
                            </a>
                        ) : (
                            <Link
                                href={trialPrimaryButtonUrl}
                                className="inline-block rounded-lg bg-vbox-red px-8 py-3.5 font-semibold text-white transition hover:bg-vbox-red-bright"
                            >
                                {trialPrimaryButtonText}
                            </Link>
                        )}
                        {trialSecondaryIsExternal ? (
                            <a
                                href={trialSecondaryButtonUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block rounded-lg border border-amber-500/80 bg-black/70 px-6 py-3.5 font-medium text-white transition hover:bg-black/80"
                            >
                                {trialSecondaryButtonText}
                            </a>
                        ) : (
                            <Link
                                href={trialSecondaryButtonUrl}
                                className="inline-block rounded-lg border border-amber-500/80 bg-black/70 px-6 py-3.5 font-medium text-white transition hover:bg-black/80"
                            >
                                {trialSecondaryButtonText}
                            </Link>
                        )}
                    </div>
                </MotionColumn>
            </MotionSection>

            {/* ========== BENEFITS ========== */}
            <MotionSection id="benefits" variant="none" className="mt-14 mb-14 flex min-h-[560px] flex-col overflow-hidden lg:min-h-[640px]" style={{ backgroundColor: 'rgb(34, 21, 22)' }}>
                <div className="grid flex-1 grid-cols-1 lg:grid-cols-[3fr_5fr] lg:min-h-0 lg:items-stretch lg:gap-0">
                    <MotionColumn from="left" className="relative min-h-[380px] lg:min-h-0 overflow-hidden" style={{ backgroundColor: 'rgb(34, 21, 22)' }}>
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url(${benefitsImage})` }}
                        />
                        <div className="absolute left-4 bottom-4 z-10 px-3 py-4 bg-vbox-red text-white shadow-lg max-w-[120px] lg:left-8 lg:bottom-8 lg:max-w-[130px] lg:px-4 lg:py-5" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 90% 100%, 0 100%, 0 90%)' }}>
                            <p className="text-[10px] font-semibold uppercase tracking-wider opacity-95">{benefitsBadgeLabel}</p>
                            <p className="text-2xl font-bold leading-tight lg:text-3xl">{benefitsBadgeValue}</p>
                        </div>
                    </MotionColumn>
                    <MotionColumn from="right" delay={0.08} className="flex min-h-0 flex-col justify-center overflow-y-auto px-4 py-12 lg:px-10 lg:py-16 xl:px-16" style={{ backgroundColor: 'rgb(34, 21, 22)' }}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-vbox-red">{benefitsLabel}</p>
                        <h2 className="mt-1.5 text-2xl font-bold text-white lg:text-3xl">{benefitsTitle}</h2>
                        <MotionStagger speed="tight" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {benefitsItems.map((item, i) => (
                                <MotionStaggerItem key={i} variant="reveal" className="flex gap-4">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center text-vbox-teal-light" aria-hidden>
                                        {(benefitsIcons[item.icon] ?? benefitsIcons.satellite)('h-8 w-8')}
                                    </span>
                                    <div>
                                        <h3 className="font-bold text-white">{item.title}</h3>
                                        <p className="mt-0.5 text-sm text-white/70">{item.desc}</p>
                                    </div>
                                </MotionStaggerItem>
                            ))}
                        </MotionStagger>
                    </MotionColumn>
                </div>
                <div ref={benefitsStatsRef} className="mt-auto shrink-0 px-4 pt-6 pb-8 lg:pb-12">
                    <MotionReveal variant="softZoom">
                    <div className="mx-auto max-w-6xl rounded-3xl bg-vbox-gold py-8 lg:py-20">
                        <div className="flex flex-wrap items-center justify-center gap-8 px-4 lg:gap-12 lg:px-8">
                            {effectiveBenefitsStats.map((stat, i) => (
                                <div key={i} className="text-center">
                                    <p className="text-2xl font-bold text-black lg:text-3xl">{stat.format(statsValues[i] ?? 0)}</p>
                                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-black/80">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    </MotionReveal>
                </div>
            </MotionSection>

            {/* ========== FAQ ========== */}
            <MotionSection id="faq" variant="none" className="py-16 lg:py-26" style={{ backgroundColor: 'rgb(34, 21, 22)' }}>
                <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
                        <MotionColumn from="left">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-vbox-gold">{pageSections.faq?.label ?? pageSections.faq?.name ?? 'FAQ'}</p>
                            <h2 className="mt-2 text-2xl font-bold text-white lg:text-3xl">{pageSections.faq?.title ?? pageSections.faq?.headline ?? 'Find what you want to know'}</h2>
                            <MotionStagger speed="list" className="mt-8 space-y-3">
                                {(pageSections.faq?.items || faqItems).map((item, i) => (
                                    <MotionStaggerItem key={i} variant="silky" className="overflow-hidden rounded-xl bg-white/[0.06] transition">
                                    <div className="overflow-hidden rounded-xl bg-white/[0.06] transition">
                                        <button
                                            type="button"
                                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-white"
                                            onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                                        >
                                            <span className="text-sm lg:text-base">{item.q}</span>
                                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-vbox-gold/20 text-vbox-gold">
                                                {openFaq === i ? (
                                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" /></svg>
                                                ) : (
                                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                                                )}
                                            </span>
                                        </button>
                                        {openFaq === i && (
                                            <div className="border-t border-white/10 px-5 py-4 text-sm text-white/75 leading-relaxed">
                                                {item.a}
                                            </div>
                                        )}
                                    </div>
                                    </MotionStaggerItem>
                                ))}
                            </MotionStagger>
                        </div>
                        </MotionColumn>
                        <MotionColumn from="right" delay={0.1} className="relative flex justify-center lg:justify-end">
                            <div className="relative h-[420px] w-full max-w-lg overflow-hidden rounded-tl-[1.5rem] rounded-tr-[2.5rem] rounded-br-[2.5rem] rounded-bl-[1.5rem] lg:h-[560px] lg:max-w-xl">
                                <img
                                    src={pageSections.faq?.image ?? '/images/faq.png'}
                                    alt=""
                                    className="h-full w-full object-cover object-center"
                                />
                            </div>
                        </MotionColumn>
                    </div>
                </div>
            </MotionSection>

            {/* ========== FOOTER ========== */}
            <MotionSection as="footer" variant="fadeIn" className="relative border-t border-white/10 overflow-hidden" style={{ backgroundColor: 'rgb(10, 1, 2)' }}>
                <div
                    className="absolute inset-0 opacity-70"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)',
                        backgroundSize: '72px 72px',
                    }}
                    aria-hidden
                />
                <div className="relative z-10 mx-auto w-full px-4 py-14 lg:py-16 lg:px-8">
                    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
                        <div className="lg:col-span-1">
                            <div className="flex items-center"><SiteLogo variant="footer" /></div>
                            <p className="mt-3 text-sm text-white/80">{footerText}</p>
                            <p className="mt-4 font-semibold text-white">Social Media</p>
                            <div className="mt-2 flex gap-3 text-amber-400">
                                <a href="#" className="transition hover:opacity-80" aria-label="WhatsApp">📱</a>
                                <a href="#" className="transition hover:opacity-80" aria-label="YouTube">▶</a>
                                <a href="#" className="transition hover:opacity-80" aria-label="Facebook">f</a>
                                <a href="#" className="transition hover:opacity-80" aria-label="Twitter">𝕏</a>
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-white">Services</h3>
                            <ul className="mt-3 space-y-2 text-sm text-white/80">
                                <li><Link href="/" className="transition hover:text-white">Home</Link></li>
                                <li><Link href="/buy-now" className="transition hover:text-white">Buy Now</Link></li>
                                <li><Link href="/services" className="transition hover:text-white">Services</Link></li>
                                <li><Link href="/setup-guide" className="transition hover:text-white">Setup Guide</Link></li>
                                <li><Link href="/channel-list" className="transition hover:text-white">Channel List</Link></li>
                                <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-white">Available Areas</h3>
                            <ul className="mt-3 space-y-2 text-sm text-white/80">
                                <li><Link href="#" className="transition hover:text-white">United Kingdom</Link></li>
                                <li><Link href="#" className="transition hover:text-white">Australia</Link></li>
                                <li><Link href="#" className="transition hover:text-white">Switzerland</Link></li>
                                <li><Link href="#" className="transition hover:text-white">Other Countries</Link></li>
                                <li><Link href="#" className="transition hover:text-white">Europe</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-white">Information</h3>
                            <ul className="mt-3 space-y-2 text-sm text-white/80">
                                <li><Link href="#" className="transition hover:text-white">Blog</Link></li>
                                <li><Link href="#" className="transition hover:text-white">Services</Link></li>
                                <li><Link href="#" className="transition hover:text-white">Resources</Link></li>
                                <li><Link href="/channel-list" className="transition hover:text-white">Channel List</Link></li>
                                <li><Link href="#" className="transition hover:text-white">Location In Map</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-white">Get In Touch</h3>
                            <p className="mt-3 text-sm text-vbox-red-orange">{contactPhone}</p>
                            <p className="text-xs text-white/70">(for customer service and support)</p>
                            <p className="mt-2 text-sm text-vbox-red-orange">{contactPhone}</p>
                            <p className="text-xs text-white/70">(for new customers)</p>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 bg-vbox-red px-4 py-4 lg:px-8">
                    <p className="text-center text-sm text-white">© {new Date().getFullYear()} {siteName} | All rights reserved.</p>
                </div>
            </MotionSection>
            </SiteLayout>
        </>
    );
}
