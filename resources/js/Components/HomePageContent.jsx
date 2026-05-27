import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';
import SiteLayout from '@/Layouts/SiteLayout';
import SiteLogo from '@/Components/SiteLogo';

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

export default function Welcome() {
    const { settings = {} } = usePage().props;
    const siteName = settings.site_name ?? 'Vbox TV';
    const footerText = settings.footer_text ?? 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!';
    const contactPhone = settings.contact_phone ?? '+ 44 7473 445957';
    const [searchQuery, setSearchQuery] = useState('');
    const [openFaq, setOpenFaq] = useState(0);
    const enjoyCarouselRef = useRef(null);
    const benefitsStatsRef = useRef(null);
    const [statsValues, setStatsValues] = useState([0, 0, 0, 0, 0]);
    const [statsAnimated, setStatsAnimated] = useState(false);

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
                    setStatsValues(benefitsStats.map((s) => s.target * eased));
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
                    <HeroRowMarquee rowId={1} reverse={false} />
                </div>
                <div className="absolute left-0 right-0 top-1/3 h-1/3 overflow-hidden">
                    <HeroRowMarquee rowId={2} reverse />
                </div>
                <div className="absolute left-0 right-0 top-2/3 h-1/3 overflow-hidden">
                    <HeroRowMarquee rowId={3} reverse={false} />
                </div>

                <div className="relative z-10 mx-auto w-full px-4 py-20 text-center">
                    <p className="mx-auto mt-20 w-full max-w-4xl text-center text-lg text-[rgb(238,224,146)]">
                        FAST TV CONNECTION
                    </p>
                    <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-lg md:text-5xl lg:text-6xl">
                        Enjoy Top Quality Streaming <br />With Vbox
                    </h1>
                    <p className="mx-auto mt-8 w-full max-w-4xl text-center text-lg text-white/90">
                        Includes all your favorite channels with local news, live sports, weather,
                    </p>
                    <div className="mx-auto mt-10 flex w-full max-w-4xl items-center gap-2 overflow-hidden rounded-full border border-white/5 bg-black/40 p-1.5 shadow-xl backdrop-blur-md">
                        <input
                            type="text"
                            placeholder="Search your content here"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="min-w-0 flex-1 border-0 bg-transparent px-5 py-3.5 text-white placeholder-white/50 outline-none focus:border-0 focus:outline-none focus:ring-0"
                        />
                        <button className="shrink-0 rounded-full bg-vbox-red px-6 py-3 font-semibold text-white transition hover:bg-vbox-red-bright">
                            Search Now
                        </button>
                    </div>
                    <ul className="mx-auto mt-8 grid w-full max-w-4xl grid-cols-2 gap-6 text-white/90">
                        <li className="flex items-center gap-2 justify-self-end">
                            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 border-vbox-teal-light bg-transparent text-vbox-teal-light">
                                <CheckIcon className="h-4 w-4" />
                            </span>
                            <span>Connect several devices at once,</span>
                        </li>
                        <li className="flex items-center gap-2 justify-self-start">
                            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 border-vbox-teal-light bg-transparent text-vbox-teal-light">
                                <CheckIcon className="h-4 w-4" />
                            </span>
                            <span>1000 indian channels FHD</span>
                        </li>
                        <li className="col-span-2 flex items-center justify-center gap-2">
                            <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border-2 border-vbox-teal-light bg-transparent text-vbox-teal-light">
                                <CheckIcon className="h-4 w-4" />
                            </span>
                            <span>1000K new and old movies</span>
                        </li>
                    </ul>
                </div>
                {/* Device compatibility - full width, reduced gap */}
                <div className="relative z-10 w-full px-4 py-6">
                    <div className="mx-auto flex w-full flex-wrap items-center justify-center gap-4 py-4 md:gap-0">
                        <div className="flex h-24 w-52 items-center justify-center overflow-hidden transition hover:scale-105 hover:bg-white/15" aria-label="Android">
                            <img src="/images/android.png" alt="Android" className="h-24 w-24 object-contain" />
                        </div>
                        <div className="flex h-24 w-52 items-center justify-center overflow-hidden transition hover:scale-105 hover:bg-white/15" aria-label="Windows">
                            <img src="/images/windows.png" alt="Windows" className="h-24 w-24 object-contain" />
                        </div>
                        <div className="flex h-24 w-52 items-center justify-center overflow-hidden transition hover:scale-105 hover:bg-white/15" aria-label="iOS">
                            <img src="/images/ios.png" alt="iOS" className="h-24 w-24 object-contain" />
                        </div>
                        <div className="flex h-24 w-52 items-center justify-center overflow-hidden transition hover:scale-105 hover:bg-white/15" aria-label="macOS">
                            <img src="/images/mac.png" alt="macOS" className="h-24 w-24 object-contain" />
                        </div>
                        <div className="flex h-24 w-52 items-center justify-center overflow-hidden transition hover:scale-105 hover:bg-white/15" aria-label="Smart TV">
                            <img src="/images/smarttv.png" alt="Smart TV" className="h-24 w-24 object-contain" />
                        </div>
                        <div className="flex h-24 w-52 items-center justify-center overflow-hidden transition hover:scale-105 hover:bg-white/15" aria-label="Linux">
                            <img src="/images/linux.png" alt="Linux" className="h-24 w-24 object-contain" />
                        </div>
                        <div className="flex h-24 w-52 items-center justify-center overflow-hidden transition hover:scale-105 hover:bg-white/15" aria-label="LG webOS">
                            <img src="/images/web-os.png" alt="LG webOS" className="h-24 w-24 object-contain" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== WHO WE ARE ========== */}
            <section id="about" className="bg-vbox-dark-maroon py-16 lg:py-24 relative overflow-hidden">
                <div className="mx-auto w-full px-4 lg:px-8">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

                        {/* Left: text content */}
                        <div className="flex flex-col gap-8">
                            <div className="flex-1">
                                <p className="text-xs font-semibold uppercase tracking-wider text-vbox-red">Who We Are</p>
                                <h2 className="mt-2 text-2xl font-bold leading-tight text-white lg:text-3xl">
                                    We are proud to offer the best <span className="text-white/95">vbox tv subscriptions</span>
                                </h2>
                                <p className="mt-4 text-sm text-white/90">
                                    Our Best TV subscriptions offer high-quality streaming, with no buffering or lagging. You can easily navigate through channels using our user-friendly interface and enjoy a seamless experience.
                                </p>
                                <div className="mt-6 grid grid-cols-1 gap-20 lg:grid-cols-2 lg:items-start">
                                    <ul className="space-y-4">
                                        <li className="flex items-center gap-3 text-sm text-white/90">
                                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                                <CheckIcon className="h-3 w-3" />
                                            </span>
                                            <span>Connect several devices at once</span>
                                        </li>
                                        <li className="flex items-center gap-3 text-sm text-white/90">
                                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                                <CheckIcon className="h-3 w-3" />
                                            </span>
                                            <span>Gig download speeds available everywhere</span>
                                        </li>
                                        <li className="flex items-center gap-3 text-sm text-white/90">
                                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                                <CheckIcon className="h-3 w-3" />
                                            </span>
                                            <span>Wall-to-wall wifi connection</span>
                                        </li>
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
                                    href="/contact"
                                    className="mt-8 inline-block rounded-lg bg-vbox-red px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                                >
                                    Subscribe Now
                                </Link>
                            </div>
                        </div>

                        {/* Right: invisible spacer so the grid column still exists */}
                        <div className="hidden lg:block" />

                    </div>
                </div>

                {/* Image panels: absolutely pinned to bottom-right of the section */}
                <div className="absolute bottom-0 right-0 hidden lg:flex items-end gap-4 w-1/2 pr-8 max-w-[calc(50%-2rem)]">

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
                                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                                style={{ backgroundImage: 'url(/images/about-tv-remote.jpg)' }}
                            />
                            <div
                                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-80 bg-cover bg-center bg-no-repeat rounded-t-lg shadow-2xl ring-2 ring-white/10 lg:h-72 lg:w-96"
                                style={{ backgroundImage: 'url(/images/remote.png)' }}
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
                            style={{ backgroundImage: 'url(/images/person.png)' }}
                        />
                    </div>

                </div>
            </section>

            {/* ========== PRICING PLANS ========== */}
            <section id="pricing" className="relative border-t border-white/5 bg-vbox-dark-maroon py-12 lg:py-16 overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_100%,rgba(80,135,121,0.06),transparent)]" aria-hidden />
                <div className="relative mx-auto w-full px-4 lg:px-8">
                    <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-vbox-red-orange">Pricing Plans</p>
                    <h2 className="mt-1.5 text-center text-2xl font-bold tracking-tight text-white lg:text-3xl">Our Affordable Pricing Plans</h2>
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                        {/* Card 1: 3 Months */}
                        <div className="flex flex-col overflow-hidden rounded-lg border border-white/5 bg-white/[0.02] shadow-md transition hover:border-white/10 hover:shadow-lg">
                            <div className="rounded-t-lg bg-emerald-600 py-2 text-center text-xs font-semibold uppercase tracking-wider text-white">Any Device</div>
                            <div className="relative flex min-h-[280px] flex-1 flex-col">
                                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(/images/person.png)' }} />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black/70" />
                                <div className="relative flex flex-1 flex-col p-4">
                                    <div className="min-h-[72px] flex items-center justify-center">
                                        <img src="/images/pricing-device-1.jpg" alt="" className="max-h-16 w-auto object-contain opacity-90 lg:max-h-20" />
                                    </div>
                                    <p className="text-xl font-bold tracking-tight text-vbox-red-orange">3 Months</p>
                                    <p className="mt-0.5 text-xs text-white/50">No Auto-renew.</p>
                                    <div className="mt-3 rounded-md bg-black/30 backdrop-blur-sm px-3 py-2.5">
                                        <ul className="space-y-1.5">
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Live TV and EPG Guide</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Movies and VOD Shows</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Compatible with all devices</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Anti-Freeze Technology</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>PPV and Sports Events</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                        </ul>
                                    </div>
                                    <Link href="/contact" className="mt-4 block w-full rounded-md bg-emerald-600 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-emerald-500">Contact Us</Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: 6 Months */}
                        <div className="flex flex-col overflow-hidden rounded-lg border border-white/5 bg-white/[0.02] shadow-md transition hover:border-white/10 hover:shadow-lg">
                            <div className="rounded-t-lg bg-emerald-600 py-2 text-center text-xs font-semibold uppercase tracking-wider text-white">Any Device</div>
                            <div className="relative flex min-h-[280px] flex-1 flex-col">
                                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(/images/person.png)' }} />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black/70" />
                                <div className="relative flex flex-1 flex-col p-4">
                                    <div className="min-h-[72px] flex items-center justify-center">
                                        <img src="/images/pricing-device-2.jpg" alt="" className="max-h-16 w-auto object-contain opacity-90 lg:max-h-20" />
                                    </div>
                                    <p className="text-xl font-bold tracking-tight text-vbox-red-orange">6 Months</p>
                                    <p className="mt-0.5 text-xs text-white/50">No Auto-renew.</p>
                                    <div className="mt-3 rounded-md bg-black/30 backdrop-blur-sm px-3 py-2.5">
                                        <ul className="space-y-1.5">
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Live TV and EPG Guide</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Movies and VOD Shows</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Compatible with all devices</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Anti-Freeze Technology</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>PPV and Sports Events</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                        </ul>
                                    </div>
                                    <Link href="/contact" className="mt-4 block w-full rounded-md bg-emerald-600 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-emerald-500">Contact Us</Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 3: 12 Months */}
                        <div className="flex flex-col overflow-hidden rounded-lg border border-white/5 bg-white/[0.02] shadow-md transition hover:border-white/10 hover:shadow-lg">
                            <div className="rounded-t-lg bg-emerald-600 py-2 text-center text-xs font-semibold uppercase tracking-wider text-white">Any Device</div>
                            <div className="relative flex min-h-[280px] flex-1 flex-col">
                                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(/images/person.png)' }} />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black/70" />
                                <div className="relative flex flex-1 flex-col p-4">
                                    <div className="min-h-[72px] flex items-center justify-center">
                                        <img src="/images/pricing-device-3.jpg" alt="" className="max-h-16 w-auto object-contain opacity-90 lg:max-h-20" />
                                    </div>
                                    <p className="text-xl font-bold tracking-tight text-vbox-red-orange">12 Months</p>
                                    <p className="mt-0.5 text-xs text-white/50">No Auto-renew.</p>
                                    <div className="mt-3 rounded-md bg-black/30 backdrop-blur-sm px-3 py-2.5">
                                        <ul className="space-y-1.5">
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Live TV and EPG Guide</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Movies and VOD Shows</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Compatible with all devices</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Anti-Freeze Technology</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>PPV and Sports Events</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                        </ul>
                                    </div>
                                    <Link href="/contact" className="mt-4 block w-full rounded-md bg-emerald-600 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-emerald-500">Contact Us</Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 4: 15 Months */}
                        <div className="flex flex-col overflow-hidden rounded-lg border border-white/5 bg-white/[0.02] shadow-md transition hover:border-white/10 hover:shadow-lg">
                            <div className="rounded-t-lg bg-emerald-600 py-2 text-center text-xs font-semibold uppercase tracking-wider text-white">Any Device</div>
                            <div className="relative flex min-h-[280px] flex-1 flex-col">
                                <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(/images/person.png)' }} />
                                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/45 to-black/70" />
                                <div className="relative flex flex-1 flex-col p-4">
                                    <div className="min-h-[72px] flex items-center justify-center">
                                        <img src="/images/pricing-device-4.jpg" alt="" className="max-h-16 w-auto object-contain opacity-90 lg:max-h-20" />
                                    </div>
                                    <p className="text-xl font-bold tracking-tight text-vbox-red-orange">15 Months</p>
                                    <p className="mt-0.5 text-xs text-white/50">No Auto-renew.</p>
                                    <div className="mt-3 rounded-md bg-black/30 backdrop-blur-sm px-3 py-2.5">
                                        <ul className="space-y-1.5">
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Live TV and EPG Guide</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Movies and VOD Shows</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Compatible with all devices</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>Anti-Freeze Technology</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                            <li className="flex items-center justify-between gap-2 text-xs text-white/85"><span>PPV and Sports Events</span><span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><CheckIcon className="h-2.5 w-2.5" /></span></li>
                                        </ul>
                                    </div>
                                    <Link href="/contact" className="mt-4 block w-full rounded-md bg-emerald-600 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-emerald-500">Contact Us</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== OUR CONTENT / MORE TO STREAM ========== */}
            <section id="content" className="relative border-t border-white/10 bg-vbox-dark-maroon py-16 lg:py-24 overflow-hidden">
                <div className="relative mx-auto w-full px-4 lg:px-8">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12 lg:items-center">
                        {/* Left: lifestyle image + devices + abstract shapes */}
                        <div className="relative order-2 lg:order-1">
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                                <div
                                    className="absolute inset-0 bg-center bg-no-repeat"
                                    style={{ backgroundImage: 'url(/images/our-content-vbox.png)', backgroundSize: '100%' }}
                                />
                                <div className="absolute left-0 top-0 h-24 w-24 rounded-tl-xl bg-[#c1a86a] opacity-90 lg:h-28 lg:w-28" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} aria-hidden />
                                <div className="absolute left-8 top-4 h-20 w-20 rounded-lg bg-[#c97a7a] opacity-90 lg:left-10 lg:top-6 lg:h-24 lg:w-24" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} aria-hidden />
                                <div className="absolute bottom-4 left-4 flex items-end gap-2 lg:bottom-6 lg:left-6">
                                    <img src="/images/content-vbox-device.png" alt="" className="h-14 w-auto object-contain drop-shadow-lg lg:h-16" />
                                    <img src="/images/content-remote.png" alt="" className="h-12 w-auto object-contain drop-shadow-lg lg:h-14" />
                                </div>
                            </div>
                        </div>

                        {/* Right: text content + CTA */}
                        <div className="order-1 lg:order-2">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-vbox-red">Our Content</p>
                            <h2 className="mt-1.5 text-2xl font-bold leading-tight text-white lg:text-3xl">More to Stream</h2>
                            <p className="mt-4 text-sm text-white/90 leading-relaxed">
                                With our large and comprehensive collection of TV channels, never miss your favorite sports games and TV shows. You can be the first to see your new episode.
                            </p>
                            <p className="mt-3 text-sm text-white/90 leading-relaxed">
                                Watch exclusive sports channels every week. Get top-rated TV customer service. Bundle your favorite services.
                            </p>
                            <ul className="mt-5 space-y-2.5">
                                <li className="flex items-center gap-2.5 text-sm text-white/90">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                        <CheckIcon className="h-3 w-3" />
                                    </span>
                                    <span>1000 indian channels 4K</span>
                                </li>
                                <li className="flex items-center gap-2.5 text-sm text-white/90">
                                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500 text-white">
                                        <CheckIcon className="h-3 w-3" />
                                    </span>
                                    <span>1000K new and old movies</span>
                                </li>
                            </ul>
                            <Link
                                href="/channel-list"
                                className="mt-6 inline-block rounded-lg bg-vbox-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-vbox-red-bright"
                            >
                                View Content List
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== ENJOY YOUR TIME ========== */}
            <section id="enjoy" className="border-t border-white/10 bg-vbox-dark-maroon py-16 lg:py-20">
                <div className="mx-auto w-full px-4 lg:px-8">
                    <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/80">Enjoy Your Time</p>
                    <h2 className="mt-2 text-center text-2xl font-bold leading-tight text-white lg:text-3xl">
                        Enjoy watching now Movies, Series, Shows, Serial, Anime and More
                    </h2>
                    <div className="mt-10 -mx-4 lg:mx-0 w-full">
                        <div
                            ref={enjoyCarouselRef}
                            className="enjoy-carousel flex gap-4 overflow-x-auto overflow-y-hidden scroll-smooth"
                            style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
                                <div
                                    key={i}
                                    className="enjoy-card flex-shrink-0 rounded-2xl overflow-hidden bg-white/5 shadow-lg"
                                    style={{ scrollSnapAlign: 'start', width: 'calc(50% - 0.5rem)', minWidth: '120px' }}
                                >
                                    <div className="aspect-[3/4] w-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(/images/venom.jpg)` }} />
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className="mt-8 text-center text-sm text-white/80">Everything you need to enjoy your time</p>
                    <div className="mt-6 flex justify-center">
                        <Link
                            href="/buy-now"
                            className="inline-block rounded-lg bg-vbox-red px-8 py-3.5 text-base font-semibold text-white transition hover:bg-vbox-red-bright"
                        >
                            Get It Now
                        </Link>
                    </div>
                </div>
            </section>
            <style>{`
                @media (min-width: 640px) { .enjoy-card { width: calc(33.333% - 0.5rem) !important; min-width: 140px; } }
                @media (min-width: 768px) { .enjoy-card { width: calc(25% - 0.6rem) !important; min-width: 150px; } }
                @media (min-width: 1024px) { .enjoy-card { width: calc((100% - 3rem) / 6) !important; min-width: 0; } }
                .enjoy-carousel::-webkit-scrollbar { display: none; }
            `}</style>

            {/* ========== CTA – Trial hero (image style) ========== */}
            <section className="relative border-t border-white/10 min-h-[420px] overflow-hidden bg-vbox-maroon">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ backgroundImage: 'url(/images/services.png)' }}
                />
                <div className="absolute inset-0 bg-black/35" aria-hidden />
                <div
                    className="absolute left-0 top-0 bottom-0 w-full max-w-[72%] pointer-events-none"
                    style={{ background: 'linear-gradient(to right, rgba(55, 30, 30, 0.62), transparent)' }}
                    aria-hidden
                />
                <div
                    className="absolute right-4 top-0 bottom-5 w-full max-w-[40%] bg-no-repeat bg-right bg-contain pointer-events-none mix-blend-screen"
                    style={{ backgroundImage: 'url(/images/shape.png)' }}
                    aria-hidden
                />
                <div className="relative z-10 mx-auto flex min-h-[420px] w-full max-w-7xl flex-col justify-center px-4 py-16 text-left lg:px-8 lg:max-w-[55%] lg:ml-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-vbox-red">Trial</p>
                    <h2 className="mt-2 text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl">
                        Start now. Don&apos;t hesitate to test our service
                    </h2>
                    <p className="mt-3 text-base text-white/90">
                        Test account. Get full access to all channels and VOD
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
                                <span className="text-2xl font-bold text-vbox-red md:text-3xl">free</span>
                                <span className="text-base font-normal text-white/80">/ 1 Days</span>
                            </p>
                            <p className="mt-0.5 text-sm text-white/80">1 Days Test Satisfied</p>
                        </div>
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <Link
                            href="/buy-now"
                            className="inline-block rounded-lg bg-vbox-red px-8 py-3.5 font-semibold text-white transition hover:bg-vbox-red-bright"
                        >
                            Test Now Our Service
                        </Link>
                        <a
                            href="tel:+447473445957"
                            className="inline-block rounded-lg border border-amber-500/80 bg-black/70 px-6 py-3.5 font-medium text-white transition hover:bg-black/80"
                        >
                            Call: +44 7473445957 For Any Enquiry
                        </a>
                    </div>
                </div>
            </section>

            {/* ========== BENEFITS ========== */}
            <section id="benefits" className="mt-14 mb-14 overflow-hidden" style={{ backgroundColor: 'rgb(34, 21, 22)' }}>
                <div className="grid grid-cols-1 lg:grid-cols-[3fr_5fr] min-h-[560px] lg:min-h-[640px] lg:items-stretch lg:gap-0">
                    <div className="relative min-h-[380px] lg:min-h-0 overflow-hidden" style={{ backgroundColor: 'rgb(34, 21, 22)' }}>
                        <div
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: 'url(/images/benefits.png)' }}
                        />
                        <div className="absolute left-4 bottom-4 z-10 px-3 py-4 bg-vbox-red text-white shadow-lg max-w-[120px] lg:left-8 lg:bottom-8 lg:max-w-[130px] lg:px-4 lg:py-5" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 90% 100%, 0 100%, 0 90%)' }}>
                            <p className="text-[10px] font-semibold uppercase tracking-wider opacity-95">Experience of</p>
                            <p className="text-2xl font-bold leading-tight lg:text-3xl">10 Yrs</p>
                        </div>
                    </div>
                    <div className="flex min-h-0 flex-col justify-center overflow-y-auto px-4 py-12 lg:px-10 lg:py-16 xl:px-16" style={{ backgroundColor: 'rgb(34, 21, 22)' }}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-vbox-red">Benefits</p>
                        <h2 className="mt-1.5 text-2xl font-bold text-white lg:text-3xl">Only benefits</h2>
                        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {benefitsList.map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center text-vbox-teal-light" aria-hidden>
                                        {benefitsIcons[item.icon]('h-8 w-8')}
                                    </span>
                                    <div>
                                        <h3 className="font-bold text-white">{item.title}</h3>
                                        <p className="mt-0.5 text-sm text-white/70">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div ref={benefitsStatsRef} className="mx-auto mt-10 max-w-6xl rounded-3xl bg-vbox-gold py-8 lg:mt-12 lg:py-20">
                    <div className="flex flex-wrap items-center justify-center gap-8 px-4 lg:gap-12 lg:px-8">
                        {benefitsStats.map((stat, i) => (
                            <div key={i} className="text-center">
                                <p className="text-2xl font-bold text-black lg:text-3xl">{stat.format(statsValues[i] ?? 0)}</p>
                                <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-black/80">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== FAQ ========== */}
            <section id="faq" className="py-16 lg:py-26" style={{ backgroundColor: 'rgb(34, 21, 22)' }}>
                <div className="mx-auto max-w-[90rem] px-6 lg:px-10">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-vbox-gold">FAQ</p>
                            <h2 className="mt-2 text-2xl font-bold text-white lg:text-3xl">Find what you want to know</h2>
                            <div className="mt-8 space-y-3">
                                {faqItems.map((item, i) => (
                                    <div key={i} className="overflow-hidden rounded-xl bg-white/[0.06] transition">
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
                                ))}
                            </div>
                        </div>
                        <div className="relative flex justify-center lg:justify-end">
                            <div className="relative h-[420px] w-full max-w-lg overflow-hidden rounded-tl-[1.5rem] rounded-tr-[2.5rem] rounded-br-[2.5rem] rounded-bl-[1.5rem] lg:h-[560px] lg:max-w-xl">
                                <img
                                    src="/images/faq.png"
                                    alt=""
                                    className="h-full w-full object-cover object-center"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== FOOTER ========== */}
            <footer className="relative border-t border-white/10 overflow-hidden" style={{ backgroundColor: 'rgb(10, 1, 2)' }}>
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
            </footer>
            </SiteLayout>
        </>
    );
}
