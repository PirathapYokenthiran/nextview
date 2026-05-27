import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';
import SiteLayout from '@/Layouts/SiteLayout';
import SiteLogo from '@/Components/SiteLogo';
import { MotionSection, MotionReveal, MotionColumn, MotionStagger, MotionStaggerItem } from '@/Components/motion';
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

function HeroRowMarquee({ reverse = false, rowId }) {
    const row1 = (
        <>
            {[...Array(10)].map((_, i) => (
                <div key={i} className="hero-slide" style={{ backgroundImage: 'url(/images/unnamed.jpg)' }} />
            ))}
        </>
    );
    const row2 = (
        <>
            <div className="hero-slide" style={{ backgroundImage: 'url(/images/game-of-thrones.jpg)' }} />
            {[...Array(8)].map((_, i) => (
                <div key={i} className="hero-slide" style={{ backgroundImage: 'url(/images/the-dark-reign-of-the-shelby-family.jpg)' }} />
            ))}
            <div className="hero-slide" style={{ backgroundImage: 'url(/images/game-of-thrones.jpg)' }} />
        </>
    );
    const row3 = (
        <>
            {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((n, i) => (
                <div key={i} className="hero-slide" style={{ backgroundImage: `url(/images/unnamed.jpg)` }} />
            ))}
        </>
    );
    const content = rowId === 1 ? row1 : rowId === 2 ? row2 : row3;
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

export default function AboutUs({ pageSections = {} }) {
    const { settings = {} } = usePage().props;
    const siteName = getSiteName(settings);
    const footerText = settings.footer_text ?? 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!';
    const contactPhone = settings.contact_phone ?? '+ 44 7473 445957';
    const siteEmail = settings.site_email ?? 'support@vboxtv.com';
    const [openFaq, setOpenFaq] = useState(0);
    const benefitsStatsRef = useRef(null);
    const [statsValues, setStatsValues] = useState([0, 0, 0, 0, 0]);
    const [statsAnimated, setStatsAnimated] = useState(false);
    const effectiveBenefitsStats = (Array.isArray(pageSections.benefits_stats?.stats) && pageSections.benefits_stats.stats.length > 0
        ? pageSections.benefits_stats.stats
        : benefitsStats
    ).map((stat, index) => {
        const target = Number(stat?.target ?? benefitsStats[index]?.target ?? 0);
        const label = String(stat?.label ?? benefitsStats[index]?.label ?? '');
        const displayValue = String(stat?.displayValue ?? stat?.display_value ?? '').trim();
        const fallbackFormatter = benefitsStats[index]?.format ?? ((n) => String(Math.round(n)));
        return {
            target,
            label,
            displayValue,
            format: displayValue ? (() => displayValue) : fallbackFormatter,
        };
    });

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
    }, [statsAnimated, effectiveBenefitsStats]);

    return (
        <>
            <Head title={`About Us - ${siteName}`} />
            <SiteLayout className="bg-white text-gray-900" style={{ backgroundColor: 'white' }}>
                {/* ========== HERO – exact style: dark top (~40%) + grid left third + spacing + centered image 60–70% + white bottom ========== */}
            <MotionSection variant="none" className="relative z-10 w-full overflow-visible bg-black">
                {/* Grid: left third only, thin dark gray lines, checkerboard, down to above the photo */}
                <div
                    className="absolute left-0 top-0 z-0 h-full w-1/3 max-w-md opacity-70"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)',
                        backgroundSize: '24px 24px',
                    }}
                    aria-hidden
                />
                <div className="relative z-10 flex w-full flex-col">
                    {/* Top dark area: breadcrumbs + headline with spacing */}
                    <MotionReveal variant="silky" className="mx-auto w-full max-w-6xl px-4 pt-8 pb-4 text-left lg:px-8 lg:pt-12 lg:pb-6">
                        <nav className="mb-6 text-sm text-white/95 lg:mb-8" aria-label="Breadcrumb">
                            <Link href="/" className="text-vbox-red hover:underline">Home</Link>
                            <span className="mx-2 text-white">&gt;</span>
                            <span className="text-white">About Us</span>
                        </nav>
                        <h1 className="max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[2.25rem] lg:text-[2.5rem] lg:leading-snug">
                        {pageSections.hero?.headline ?? pageSections.hero?.title ?? 'Norflo is the fastest internet provider in whole Europe to the mass communication'}
                        </h1>
                        {(pageSections.hero?.ctaText || pageSections.hero?.linkText) && (
                            <div className="mt-6">
                                <Link
                                    href={pageSections.hero?.ctaUrl || pageSections.hero?.linkUrl || '#'}
                                    className="inline-block rounded-lg bg-vbox-red px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                                >
                                    {pageSections.hero?.ctaText || pageSections.hero?.linkText}
                                </Link>
                            </div>
                        )}
                    </MotionReveal>
                    <MotionReveal variant="softZoom" delay={0.08} className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-0 pt-2 lg:px-8 lg:pt-4 -mb-24 lg:-mb-32">
                        <img
                            src={pageSections.hero?.image ?? '/images/aboutushero.png'}
                            alt="About Vbox TV – team and streaming"
                            className="block w-full object-cover object-center max-h-[58vh]"
                        />
                    </MotionReveal>
                </div>
                {/* White strip at bottom of hero (page bg continues below) */}
            </MotionSection>

            {/* ========== WHO WE ARE ========== */}
            <MotionSection id="about" variant="none" className="bg-white pt-16 pb-8 lg:pt-24 lg:pb-12 relative z-0 overflow-hidden border-t border-gray-200">
                <div className="mx-auto w-full max-w-6xl px-4 lg:px-8 pt-20 lg:pt-28">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">

                        {/* Left: text content */}
                        <MotionColumn from="left" className="flex flex-col gap-6">
                            <p className="text-xs font-semibold uppercase tracking-wider text-vbox-red">{pageSections.who_we_are?.label ?? 'Who We Are'}</p>
                            <h2 className="text-2xl font-bold leading-tight text-gray-900 lg:text-3xl">
                                {pageSections.who_we_are?.title ?? 'We are proud to offer the best vbox tv subscriptions'}
                            </h2>
                            <p className="text-sm text-gray-700">
                                {pageSections.who_we_are?.body ?? 'Our Best TV subscriptions offer high-quality streaming, with no buffering or lagging. You can easily navigate through channels using our user-friendly interface and enjoy a seamless experience.'}
                            </p>
                            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
                                <ul className="space-y-4">
                                    {(pageSections.who_we_are?.list ?? ['Connect several devices at once', 'Gig download speeds available everywhere', 'Wall-to-wall wifi connection']).map((text, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                                <CheckIcon className="h-3 w-3" />
                                            </span>
                                            <span>{text}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="lg:border-l lg:border-gray-300 lg:pl-8">
                                    <p className="text-base font-medium" style={{ color: '#4285F4' }}>
                                        G<span style={{ color: '#EA4335' }}>o</span><span style={{ color: '#FBBC05' }}>o</span><span style={{ color: '#4285F4' }}>g</span><span style={{ color: '#34A853' }}>l</span><span style={{ color: '#EA4335' }}>e</span>
                                    </p>
                                    <p className="mt-2 flex items-center gap-2">
                                        <span className="text-xl font-bold text-gray-900">4.6</span>
                                        <span className="text-amber-400 text-sm" aria-hidden>★★★★★</span>
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">Based on 40 reviews</p>
                                    <p className="mt-3 text-[10px] text-gray-500">
                                        powered by <span style={{ color: '#4285F4' }}>G</span><span style={{ color: '#EA4335' }}>o</span><span style={{ color: '#FBBC05' }}>o</span><span style={{ color: '#4285F4' }}>g</span><span style={{ color: '#34A853' }}>l</span><span style={{ color: '#EA4335' }}>e</span>
                                    </p>
                                </div>
                            </div>
                            <Link
                                href={pageSections.who_we_are?.ctaUrl ?? '/contact'}
                                className="inline-block w-fit rounded-lg bg-vbox-red px-4 py-2 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                            >
                                {pageSections.who_we_are?.ctaText ?? 'Subscribe Now'}
                            </Link>
                        </MotionColumn>

                        {/* Right: image panels — same row as text, vertically centered */}
                        <MotionColumn from="right" delay={0.1} className="flex items-center justify-end gap-4">
                            {/* Left image panel: TV remote */}
                            <div className="relative overflow-visible flex-1 max-w-[200px] lg:max-w-[240px]">
                                <div className="about-stat-card absolute -top-20 right-0 bg-[#F2F0B0] px-3 py-2 text-vbox-dark shadow-lg z-10">
                                    <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">Active<br />Subscription</p>
                                    <p className="mt-0.5 text-lg font-extrabold">5.3K</p>
                                </div>
                                <div className="relative overflow-hidden rounded-t-xl h-56 lg:h-64">
                                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${pageSections.who_we_are?.image1 ?? '/images/about-tv-remote.jpg'})` }} />
                                    <div
                                        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-44 w-56 bg-cover bg-center bg-no-repeat rounded-t-lg shadow-2xl ring-2 ring-gray-200 lg:h-52 lg:w-64"
                                        style={{ backgroundImage: `url(${pageSections.who_we_are?.image2 ?? '/images/remote.png'})` }}
                                    />
                                    <div className="about-stat-card absolute left-2 top-0 bg-[#9FE1C8] px-3 py-2 text-vbox-dark shadow-lg z-10 lg:left-4">
                                        <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">Five Star<br />Reviews</p>
                                        <p className="mt-0.5 text-lg font-extrabold">1000K</p>
                                    </div>
                                </div>
                            </div>
                            {/* Right image panel: theater */}
                            <div className="relative overflow-hidden rounded-t-xl flex-1 max-w-[180px] lg:max-w-[220px] h-72 lg:h-80">
                                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${pageSections.who_we_are?.image3 ?? '/images/person.png'})` }} />
                            </div>
                        </MotionColumn>
                    </div>
                </div>
            </MotionSection>

            {/* ========== PRICING PLANS ========== */}
          

            {/* ========== POWERING DAILY LIFE / INTERNET + MOBILE ========== */}
            <MotionSection id="content" variant="none" className="relative border-t border-gray-200 bg-white py-16 lg:py-24 overflow-hidden">
                <div className="relative mx-auto w-full max-w-6xl px-4 lg:px-8">
                    <MotionReveal variant="silky">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vbox-red">{pageSections.powering_daily_life?.label ?? 'POWERING DAILY LIFE'}</p>
                    <h2 className="mt-1.5 text-2xl font-bold leading-tight text-gray-900 lg:text-3xl">{pageSections.powering_daily_life?.title ?? 'Do More Of What You Love Every Day'}</h2>
                    </MotionReveal>
                    <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12 lg:items-center">
                        {/* Left: lifestyle image + price overlay */}
                        <MotionColumn from="left" className="relative order-2 lg:order-1">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                                <img
                                    src={pageSections.powering_daily_life?.image ?? '/images/about.png'}
                                    alt="Person using laptop"
                                    className="h-full w-full object-cover object-center"
                                />
                                {/* Price overlay card - top left */}
                                <div className="absolute left-4 top-4 rounded-lg border border-gray-900 bg-white p-3 shadow-lg lg:left-6 lg:top-6 lg:p-4">
                                    <p className="text-sm font-normal text-gray-900">{pageSections.powering_daily_life?.priceLabel ?? 'Affordable Home Packages'}</p>
                                    <p className="text-xs text-gray-900">{pageSections.powering_daily_life?.priceSubLabel ?? 'Starting At'}</p>
                                    <div className="mt-1 inline-block rounded bg-gray-900 px-2 py-1" style={{ transform: 'rotate(-2deg)' }}>
                                        <span className="text-xl font-bold text-white lg:text-2xl">{pageSections.powering_daily_life?.priceAmount ?? '$84.00'}</span>
                                    </div>
                                </div>
                            </div>
                        </MotionColumn>

                        {/* Right: text content + CTA */}
                        <MotionColumn from="right" delay={0.08} className="order-1 lg:order-2">
                            <h3 className="text-xl font-bold text-gray-900 lg:text-2xl">{pageSections.powering_daily_life?.heading ?? 'Save On Internet With Mobile'}</h3>
                            <p className="mt-4 text-sm leading-relaxed text-gray-500">
                                {pageSections.powering_daily_life?.body ?? "WFH life gets easier from the company that has America's fastest download speeds on a fiber-powered network."}
                            </p>
                            <ul className="mt-5 space-y-2.5">
                                {(pageSections.powering_daily_life?.list ?? ['Connect several devices at once', 'Gig download speeds available everywhere', 'Wall-to-wall wifi connection']).map((text, i) => (
                                    <li key={i} className="flex items-center gap-2.5 text-sm text-gray-500">
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                            <CheckIcon className="h-3 w-3" />
                                        </span>
                                        <span>{text}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href={pageSections.powering_daily_life?.ctaUrl ?? '/channel-list'}
                                className="mt-6 inline-block rounded-lg bg-vbox-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                            >
                                {pageSections.powering_daily_life?.ctaText ?? 'Shop Internet Plans'}
                            </Link>
                            <ul className="mt-6 space-y-1 border-l-2 border-gray-200 pl-4">
                                {(pageSections.powering_daily_life?.sidebarItems ?? ['Zoom Through The Day', 'Game Your System', 'Stream Your Fave Flicks']).map((item, i) => (
                                    <li key={i} className="text-base text-gray-400">{item}</li>
                                ))}
                            </ul>
                        </MotionColumn>
                    </div>
                </div>
            </MotionSection>

            {/* ========== OUR MISSION & OUR VISION — 2x2 touching grid ========== */}
            <MotionSection id="mission" variant="none" className="border-t border-gray-200 bg-[#F8F6EF] py-4 lg:py-6">
                <div className="mx-auto w-full max-w-6xl px-4 lg:px-8">
                    <MotionStagger speed="cards" className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-0 lg:grid-rows-2">
                        {/* Top-left: Our Mission text */}
                        <MotionStaggerItem variant="reveal" className="bg-[#F8F6EF] p-3 lg:p-4">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-vbox-red">{pageSections.mission_vision?.missionLabel ?? 'MISSION'}</p>
                            <h2 className="mt-0.5 text-lg font-bold leading-tight text-gray-900 lg:text-xl">{pageSections.mission_vision?.missionTitle ?? 'Our Mission'}</h2>
                            <div className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
                                <ul className="space-y-1">
                                    {(pageSections.mission_vision?.missionList ?? [
                                        'Connect several devices at once', 'Seamless Streaming Experience', 'Innovation in Technology',
                                        'Customer-Centric Approach', 'Data Security and Privacy', 'Reliability and Uptime', 'Collaboration and Partnerships',
                                        'Affordability and Accessibility', 'Community Engagement', 'Environmental Responsibility',
                                    ]).slice(0, 7).map((text, i) => (
                                        <li key={i} className="flex items-center gap-2 text-xs text-gray-900">
                                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                                <CheckIcon className="h-2.5 w-2.5" />
                                            </span>
                                            <span>{text}</span>
                                        </li>
                                    ))}
                                </ul>
                                <ul className="space-y-1">
                                    {(pageSections.mission_vision?.missionList ?? [
                                        'Connect several devices at once', 'Seamless Streaming Experience', 'Innovation in Technology',
                                        'Customer-Centric Approach', 'Data Security and Privacy', 'Reliability and Uptime', 'Collaboration and Partnerships',
                                        'Affordability and Accessibility', 'Community Engagement', 'Environmental Responsibility',
                                    ]).slice(7).map((text, i) => (
                                        <li key={i} className="flex items-center gap-2 text-xs text-gray-900">
                                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                                <CheckIcon className="h-2.5 w-2.5" />
                                            </span>
                                            <span>{text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </MotionStaggerItem>
                        {/* Top-right: Mission image (man with laptop) */}
                        <MotionStaggerItem variant="scaleIn" className="relative min-h-[120px] overflow-hidden lg:min-h-[160px]">
                            <img
                                src={pageSections.mission_vision?.missionImage ?? '/images/ourmision.png'}
                                alt="Our Mission"
                                className="h-full w-full object-cover object-center"
                            />
                        </MotionStaggerItem>
                        {/* Bottom-left: Vision image (woman with phone) */}
                        <MotionStaggerItem variant="scaleIn" className="relative -mt-10 min-h-[120px] overflow-hidden lg:-mt-16 lg:min-h-[160px]">
                            <img
                                src={pageSections.mission_vision?.visionImage ?? '/images/ourvision.png'}
                                alt="Our Vision"
                                className="h-full w-full object-cover object-center"
                            />
                        </MotionStaggerItem>
                        {/* Bottom-right: Our Vision text */}
                        <MotionStaggerItem variant="reveal" className="bg-[#F8F6EF] p-3 lg:p-4">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-vbox-red">{pageSections.mission_vision?.visionLabel ?? 'VISION'}</p>
                            <h2 className="mt-0.5 text-lg font-bold leading-tight text-gray-900 lg:text-xl">{pageSections.mission_vision?.visionTitle ?? 'Our Vision'}</h2>
                            <ul className="mt-2 space-y-2">
                                {(pageSections.mission_vision?.visionList ?? [
                                    { title: 'Global Connectivity Leader:', desc: 'To be recognized as a global leader in providing cutting-edge broadband and streaming services, setting the standard for connectivity innovation.' },
                                    { title: 'Empowering Digital Lifestyles:', desc: 'To be recognized as a global leader in providing cutting-edge broadband and streaming services, setting the standard for connectivity innovation.' },
                                    { title: 'Pioneering Technological Excellence:', desc: 'To be recognized as a global leader in providing cutting-edge broadband and streaming services, setting the standard for connectivity innovation.' },
                                ]).map((item, i) => (
                                    <li key={i} className="flex gap-2">
                                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-green-500 text-white mt-0.5">
                                            <CheckIcon className="h-2.5 w-2.5" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-bold text-gray-900">{item.title}</p>
                                            <p className="mt-0.5 text-xs text-gray-900 leading-snug">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </MotionStaggerItem>
                    </MotionStagger>
                </div>
            </MotionSection>
            

            {/* ========== BRAND LOGO CAROUSEL (auto-swipe) ========== */}
            <MotionSection variant="fadeIn" className="border-t border-gray-200 bg-white py-8 lg:py-10" aria-label="Our partners">
                <div className="mx-auto w-full max-w-[96rem] px-4 lg:px-8">
                    <div className="overflow-hidden">
                        <div className="flex w-max animate-brand-scroll items-center gap-12 lg:gap-16">
                            {[...Array(2)].map((_, setIndex) => (
                                <div key={setIndex} className="flex shrink-0 items-center justify-center gap-12 lg:gap-16">
                                    {(pageSections.brand_carousel?.images ?? [1, 2, 3, 4, 5, 6, 7].map((n) => `/images/brand${n}.png`)).map((src, n) => (
                                        <div
                                            key={`${setIndex}-${n}`}
                                            className="flex h-16 w-32 shrink-0 items-center justify-center lg:h-20 lg:w-40"
                                        >
                                            <img
                                                src={typeof src === 'string' ? src : `/images/brand${src}.png`}
                                                alt={`Brand ${n + 1}`}
                                                className="max-h-full w-auto max-w-full object-contain object-center opacity-90"
                                            />
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </MotionSection>


            {/* ========== ENJOY — sports, movies, TV shows & more ========== */}
            <MotionSection id="enjoy" variant="slideUp" className="overflow-hidden border-t border-gray-200 bg-white py-12 lg:py-16">
                <div className="w-full">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-0">
                        {/* Left: enjoy.png — full width half */}
                        <div className="relative min-h-[320px] w-full overflow-hidden bg-white lg:min-h-[420px]">
                            <img
                                src={pageSections.enjoy?.image ?? '/images/enjoy.png'}
                                alt="Enjoy sports, movies, TV shows and more on TV, phone and devices"
                                className="h-full w-full object-contain object-center"
                            />
                        </div>
                        {/* Right: text + pricing — full width half with inner padding */}
                        <div className="flex w-full flex-col justify-center bg-white px-4 py-8 lg:px-10 lg:py-12 xl:px-16">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vbox-red">{pageSections.enjoy?.label ?? 'ENJOY'}</p>
                            <h2 className="mt-1.5 text-2xl font-bold leading-tight text-gray-900 lg:text-3xl">
                                {(pageSections.enjoy?.title ?? 'Enjoy sports, movies, TV shows\n& more').split('\n').map((line, i) => <span key={i}>{line}{i === 0 ? <br /> : null}</span>)}
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-gray-600">
                                {pageSections.enjoy?.body ?? 'With our large and comprehensive collection of TV channels, never miss your favorite sports games and TV shows.'}
                            </p>
                            <p className="mt-4 text-base font-bold text-gray-900">
                                {pageSections.enjoy?.promoText ?? 'Subscribe Nestor TV Box & Get Free '}
                                {!pageSections.enjoy?.promoText && <span className="border-b-2 border-vbox-red">Wi-Fi For 1 Month</span>}
                            </p>
                            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {/* Red pricing box */}
                                <div className="rounded-xl bg-vbox-red px-5 py-5 text-white">
                                    <p className="text-[10px] font-semibold uppercase tracking-wider opacity-95">{pageSections.enjoy?.priceBoxLabel ?? 'STARTING FROM'}</p>
                                    <p className="mt-1 flex items-baseline gap-1">
                                        <span className="text-3xl font-bold lg:text-4xl">{pageSections.enjoy?.priceAmount ?? '$49.99'}</span>
                                        <span className="text-sm font-medium opacity-90">{pageSections.enjoy?.priceLabel ?? '/month'}</span>
                                    </p>
                                </div>
                                {/* Prepaid internet box */}
                                <div className="rounded-xl border-2 border-gray-900 bg-white px-5 py-5">
                                    <p className="text-sm text-gray-900">{pageSections.enjoy?.prepaidTitle ?? 'Nestor prepaid internet'}</p>
                                    <p className="mt-1 text-sm font-bold text-gray-900">{pageSections.enjoy?.prepaidSubtitle ?? 'Only pay for the internet you need'}</p>
                                    <Link href={pageSections.enjoy?.prepaidLinkUrl ?? '/contact'} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-gray-500 underline hover:text-vbox-red">
                                        {pageSections.enjoy?.prepaidLinkText ?? 'Learn More'}
                                        <span className="text-vbox-red">→</span>
                                    </Link>
                                </div>
                            </div>
                            <Link
                                href={pageSections.enjoy?.ctaUrl ?? '/buy-now'}
                                className="mt-6 inline-block w-fit rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-teal-700"
                            >
                                {pageSections.enjoy?.ctaText ?? 'View All Pricing Plan'}
                            </Link>
                        </div>
                    </div>
                </div>
            </MotionSection>

            {/* Stats bar (same as Welcome benefits stats) — below Enjoy */}
            <div ref={benefitsStatsRef} className="px-4 pb-8 pt-6 lg:pb-12">
                <MotionReveal variant="softZoom">
                <div className="mx-auto max-w-7xl rounded-3xl bg-vbox-gold py-8 lg:py-20">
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

            {/* ========== FAQ ========== */}
            <MotionSection variant="none" className="bg-white py-16 md:py-24">
                    <div className="mx-auto max-w-7xl px-4 lg:px-8">
                        <div className="grid gap-12 lg:grid-cols-5 lg:gap-14">
                            <MotionColumn from="left" className="lg:col-span-3">
                                <p className="text-sm font-medium uppercase tracking-wide text-vbox-red">{pageSections.faq?.label ?? pageSections.faq?.name ?? 'FAQ'}</p>
                                <h2 className="mt-3 text-3xl font-bold text-black md:text-4xl lg:text-[2.25rem]">{pageSections.faq?.title ?? pageSections.faq?.headline ?? 'Find what you want to know'}</h2>
                                <MotionStagger speed="list" className="mt-8 space-y-3">
                                    {(pageSections.faq?.items ?? faqItems).map((item, i) => (
                                        <MotionStaggerItem key={i} variant="silky" className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100/80 shadow-sm">
                                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100/80 shadow-sm">
                                            <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between px-6 py-4 text-left text-base font-medium text-black transition hover:bg-gray-200/50">
                                                <span>{item.q || 'Question'}</span>
                                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow">{openFaq === i ? '−' : '+'}</span>
                                            </button>
                                            {openFaq === i && (
                                                <div className="border-t border-gray-200 px-6 py-4 text-gray-700">
                                                    {item.a || ''}
                                                </div>
                                            )}
                                        </div>
                                        </MotionStaggerItem>
                                    ))}
                                </MotionStagger>
                            </MotionColumn>
                            <MotionColumn from="right" delay={0.1} className="hidden lg:col-span-2 lg:block">
                                <div className="sticky top-24 aspect-[3/4] min-h-[360px] overflow-hidden rounded-2xl bg-white">
                                    <img
                                        src={pageSections.faq?.image ?? '/images/girl.png'}
                                        alt="Services - Get in touch"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </MotionColumn>
                        </div>
                    </div>
                </MotionSection>

            {/* ========== BLOG HEADER (Our Latest Articles) ========== */}
            <MotionSection variant="reveal" className="border-t border-gray-200 bg-white py-10 lg:py-14">
                <div className="mx-auto max-w-7xl px-4 lg:px-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-vbox-red">
                        {pageSections.blog_header?.label ?? 'Blog'}
                    </p>
                    <div className="mt-1.5 flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                            {pageSections.blog_header?.image && (
                                <div className="hidden sm:block h-12 w-12 overflow-hidden rounded-xl bg-gray-100">
                                    <img
                                        src={pageSections.blog_header.image}
                                        alt="Blog highlight"
                                        className="h-full w-full object-cover object-center"
                                    />
                                </div>
                            )}
                            <h2 className="text-xl font-bold tracking-tight text-black md:text-2xl lg:text-3xl">
                                {pageSections.blog_header?.title ?? 'Our Latest Articles To Show'}
                            </h2>
                        </div>
                        <Link
                            href={pageSections.blog_header?.linkUrl ?? '/blog'}
                            className="text-[11px] font-medium text-emerald-700 hover:text-emerald-800 shrink-0 inline-flex items-center gap-0.5"
                        >
                            {pageSections.blog_header?.linkText ?? 'View All Articles'}
                            <span aria-hidden>→</span>
                        </Link>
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
