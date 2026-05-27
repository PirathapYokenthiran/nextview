import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import SiteLayout from '@/Layouts/SiteLayout';
import SiteLogo from '@/Components/SiteLogo';
import { MotionSection, MotionStagger, MotionStaggerItem, MotionColumn, MotionReveal } from '@/Components/motion';
import { getSiteName } from '@/utils/site';

function IconLiveTv({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 38h40M12 42h32M14 18l12-8 12 8" />
            <path d="M26 10v8M20 14h12M18 22h16" />
            <path d="M10 28c0-2 .5-4 1.5-5.5s2.5-2.5 4-3M46 28c0-2-.5-4-1.5-5.5s-2.5-2.5-4-3" />
        </svg>
    );
}
function IconMovies({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="14" y="8" width="28" height="40" rx="3" />
            <path d="M14 20h28M14 28h28M14 36h20" />
            <path d="M22 8V6M34 8V6M22 50V48M34 50V48" />
        </svg>
    );
}
function IconWebSeries({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="6" y="12" width="44" height="32" rx="2" />
            <path d="M6 24h44M18 12v-4M38 12v-4M18 44v-4M38 44v-4" />
            <path d="M16 30h24M16 36h16" />
        </svg>
    );
}

function IconSports({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="28" r="16" />
            <path d="M18 22l10-6 10 6M18 34l10 6 10-6M14 28h28M28 12v32" />
        </svg>
    );
}

function IconKids({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="20" cy="20" r="6" />
            <circle cx="36" cy="20" r="6" />
            <path d="M12 42c2-6 6-10 8-10s6 4 8 10M28 42c2-6 6-10 8-10s6 4 8 10" />
            <path d="M20 28v4M36 28v4" />
        </svg>
    );
}

function IconDocumentary({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="10" y="12" width="36" height="32" rx="3" />
            <path d="M18 20h20M18 28h20M18 36h14" />
            <path d="M24 12v-4M32 12v-4" />
        </svg>
    );
}

function IconNews({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 14h26a4 4 0 014 4v24H16a4 4 0 01-4-4V14z" />
            <path d="M42 22h2a4 4 0 014 4v14a4 4 0 01-4 4H16" />
            <path d="M20 22h14M20 28h14M20 34h8" />
        </svg>
    );
}

function IconSupport({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="24" r="10" />
            <path d="M18 24h-4a4 4 0 00-4 4v4a4 4 0 004 4h4M38 24h4a4 4 0 014 4v4a4 4 0 01-4 4h-4" />
            <path d="M22 44h12" />
        </svg>
    );
}

function IconInternational({ className = 'w-14 h-14' }) {
    return (
        <svg className={className} viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="28" r="18" />
            <path d="M10 28h36M28 10c5 5 8 11 8 18s-3 13-8 18M28 10c-5 5-8 11-8 18s3 13 8 18" />
        </svg>
    );
}

const defaultServiceCards = [
    { icon: 'live_tv', title: 'Live Tv', description: 'Our Best broadband service offer high-quality streaming.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'movies', title: 'Movies', description: 'Our Best broadband service offer high-quality streaming.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'web_series', title: 'Web Series', description: 'Our Best broadband service offer high-quality streaming.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'sports', title: 'Sports', description: 'Live sports and events in HD.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'kids', title: 'Kids', description: 'Family-friendly channels and content.', readMoreText: 'Read More', link: '/about-us' },
    { icon: 'documentaries', title: 'Documentaries', description: 'Discover real stories and facts.', readMoreText: 'Read More', link: '/about-us' },
];

function ServiceIcon({ iconKey }) {
    const normalized = String(iconKey || '').toLowerCase();
    if (normalized === 'sports') {
        return <IconSports className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
    }
    if (normalized === 'kids') {
        return <IconKids className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
    }
    if (normalized === 'news') {
        return <IconNews className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
    }
    if (normalized === 'support') {
        return <IconSupport className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
    }
    if (normalized === 'international') {
        return <IconInternational className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
    }
    if (normalized === 'movies') {
        return <IconMovies className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
    }
    if (normalized === 'web_series') {
        return <IconWebSeries className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
    }
    if (normalized === 'documentaries') {
        return <IconDocumentary className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
    }
    return <IconLiveTv className="mx-auto w-12 h-12 md:w-14 md:h-14" />;
}

export default function Services({ pageSections = {} }) {
    const { settings = {} } = usePage().props;
    const siteName = getSiteName(settings);
    const footerText = settings.footer_text ?? 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!';
    const contactPhone = settings.contact_phone ?? '+ 44 7473 445957';
    const siteEmail = settings.site_email ?? 'support@vboxtv.com';
    const [openFaq, setOpenFaq] = useState(0);

    const serviceCards = Array.isArray(pageSections.services_intro?.cards) && pageSections.services_intro.cards.length > 0
        ? pageSections.services_intro.cards
        : defaultServiceCards;
    const serviceCardsRow1 = serviceCards.slice(0, 3);
    const serviceCardsRow2 = serviceCards.slice(3);

    return (
        <>
            <Head title={`Services - ${siteName}`} />
            <SiteLayout>
                {/* ========== BREADCRUMB + PAGE TITLE ========== */}
                <MotionSection variant="fadeIn" className="bg-vbox-dark py-10 md:py-14">
                    <div className="mx-auto max-w-7xl px-4 lg:px-8">
                        <nav className="mb-4 text-sm" aria-label="Breadcrumb">
                            <Link href="/" className="text-vbox-red hover:underline">Home</Link>
                            <span className="mx-1 text-vbox-red">&gt;</span>
                            <span className="text-white">Services</span>
                        </nav>
                        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                            {pageSections.hero?.title ?? 'Services'}
                        </h1>
                    </div>
                </MotionSection>

                {/* ========== OUR SERVICES - Let's find what you need ========== */}
                <MotionSection variant="none" className="relative overflow-hidden bg-white py-16 md:py-24">
                    <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, #000 20px, #000 21px)' }} aria-hidden />
                    <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
                        <MotionReveal variant="reveal">
                        <p className="text-center text-sm font-medium uppercase tracking-wide text-vbox-red">
                            {pageSections.services_intro?.label ?? 'Our Services'}
                        </p>
                        <h2 className="mt-2 text-center text-3xl font-bold text-black md:text-4xl">
                            {pageSections.services_intro?.title ?? "Let\u2019s find what you need"}
                        </h2>
                        </MotionReveal>

                        {/* Row 1: cards */}
                        <MotionStagger speed="cards" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
                            {serviceCardsRow1.map((card, index) => (
                                (() => {
                                    const rawLink = String(card.link ?? '').trim();
                                    const resolvedLink = rawLink === '' || rawLink === '#' ? '/about-us' : rawLink;
                                    return (
                                <MotionStaggerItem key={`row1-${index}`} variant="scaleIn" className="w-full max-w-[260px]">
                                <a
                                    href={resolvedLink}
                                    className="service-card group flex w-full max-w-[260px] flex-col items-center rounded-2xl bg-vbox-dark-brown px-5 py-6 text-center transition hover:shadow-xl"
                                >
                                    <span className="text-vbox-gold">
                                        <ServiceIcon iconKey={card.icon} />
                                    </span>
                                    <h3 className="mt-3 text-lg font-bold text-white">{card.title ?? ''}</h3>
                                    <p className="mt-2 text-sm text-white/90">{card.description ?? ''}</p>
                                    <span className="mt-4 text-sm font-medium text-white transition group-hover:text-vbox-gold">{card.readMoreText ?? 'Read More'} →</span>
                                </a>
                                </MotionStaggerItem>
                                    );
                                })()
                            ))}
                        </MotionStagger>

                        {/* Row 2: remaining cards, reveal on scroll */}
                        {serviceCardsRow2.length > 0 && (
                            <MotionStagger speed="relaxed" className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
                                {serviceCardsRow2.map((card, index) => (
                                    <MotionStaggerItem key={`row2-${index}`} variant="softZoom" className="w-full max-w-[260px]">
                                        {(() => {
                                            const rawLink = String(card.link ?? '').trim();
                                            const resolvedLink = rawLink === '' || rawLink === '#' ? '/about-us' : rawLink;
                                            return (
                                        <a
                                            href={resolvedLink}
                                            className="service-card group flex flex-col items-center rounded-2xl bg-vbox-dark-brown px-5 py-6 text-center transition hover:shadow-xl w-full"
                                        >
                                            <span className="text-vbox-gold">
                                                <ServiceIcon iconKey={card.icon} />
                                            </span>
                                            <h3 className="mt-3 text-lg font-bold text-white">{card.title ?? ''}</h3>
                                            <p className="mt-2 text-sm text-white/90">{card.description ?? ''}</p>
                                            <span className="mt-4 text-sm font-medium text-white transition group-hover:text-vbox-gold">{card.readMoreText ?? 'Read More'} →</span>
                                        </a>
                                            );
                                        })()}
                                    </MotionStaggerItem>
                                ))}
                            </MotionStagger>
                        )}
                    </div>
                </MotionSection>

                {/* ========== FAQ - Find what you want to know ========== */}
                <MotionSection variant="none" className="bg-white py-16 md:py-24">
                    <div className="mx-auto max-w-7xl px-4 lg:px-8">
                        <div className="grid gap-12 lg:grid-cols-5">
                            <MotionColumn from="left" className="lg:col-span-3">
                                <p className="text-sm font-medium uppercase tracking-wide text-vbox-red">
                                    {pageSections.faq?.label ?? 'FAQ'}
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-black md:text-4xl">
                                    {pageSections.faq?.title ?? 'Find what you want to know'}
                                </h2>
                                <div className="mt-8 space-y-3">
                                    {(pageSections.faq?.items ?? [
                                        { q: 'Devices that you Support?', a: 'No need "Tech Savvy". You just download the app on your TV and you could tell what to do.' },
                                        { q: 'How I get technical support from Norflo?', a: `We offer 24/7 technical support via Live Chat, email at ${siteEmail}, and our Help Center with FAQs and setup guides.` },
                                        { q: 'How long before I can use the service?', a: 'You can start streaming within minutes after payment. We send your credentials and setup instructions right away.' },
                                        { q: "What’s about Refund Policy?", a: 'We offer a money-back guarantee within the specified period. Check our Terms for full refund policy details.' },
                                    ]).map((item, index) => (
                                        <div key={index} className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100/80 shadow-sm">
                                            <button
                                                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                                                className="flex w-full items-center justify-between px-5 py-4 text-left font-medium text-black transition hover:bg-gray-200/50"
                                            >
                                                <span>{item.q}</span>
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow">
                                                    {openFaq === index ? '−' : '+'}
                                                </span>
                                            </button>
                                            {openFaq === index && (
                                                <div className="border-t border-gray-200 px-5 py-4 text-gray-700">
                                                    {item.a}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </MotionColumn>
                            <MotionColumn from="right" delay={0.1} className="hidden lg:col-span-2 lg:block">
                                <div className="sticky top-24 aspect-[3/4] overflow-hidden rounded-2xl bg-white">
                                    <img
                                        src={pageSections.faq?.image ?? '/images/girl.png'}
                                        alt="Services - Get in touch"
                                        className=" object-cover"
                                    />
                                </div>
                            </MotionColumn>
                        </div>
                    </div>
                </MotionSection>

                {/* ========== FOOTER (same as site) ========== */}
                <MotionSection as="footer" id="contact" variant="fadeIn" className="border-t border-white/10 bg-vbox-dark">
                    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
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
                    <div className="flex flex-wrap items-center justify-between gap-4 bg-vbox-red px-4 py-4 lg:px-8">
                        <div className="flex items-center gap-2">
                            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-vbox-whatsapp text-white">📱</span>
                            <span className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-vbox-dark">Contact us</span>
                        </div>
                        <p className="text-center text-sm text-white">© {new Date().getFullYear()} {siteName} | All rights reserved.</p>
                        <div className="flex items-center gap-2">
                            <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-vbox-dark">Vbox tv</span>
                            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30" aria-label="Scroll to top">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                            </button>
                        </div>
                    </div>
                </MotionSection>
            </SiteLayout>
        </>
    );
}
