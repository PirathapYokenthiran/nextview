import { Head, Link, usePage } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import SiteLogo from '@/Components/SiteLogo';
import { MotionSection, MotionStagger, MotionStaggerItem, MotionReveal } from '@/Components/motion';
import CoverageStyleCard, { resolveCoverageCardLink } from '@/Components/CoverageStyleCard';
import { getSiteName } from '@/utils/site';

const defaultCoverageCards = [
    { image: '/images/europe.png', title: 'Europe', link: '/packages/europe' },
    { image: '/images/United-Kingdom.png', title: 'United Kingdom', link: '/packages/united-kingdom' },
    { image: '/images/australia.png', title: 'Australia', link: '/packages/australia' },
    { image: '/images/switzerland.png', title: 'Switzerland', link: '/packages/switzerland' },
    { image: '/images/other.jpg', title: 'Other Countries', link: '/packages/other-countries' },
];

export default function BuyNow({ pageSections = {} }) {
    const { settings = {} } = usePage().props;
    const siteName = getSiteName(settings);
    const footerText = settings.footer_text ?? 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!';
    const contactPhone = settings.contact_phone ?? '+ 44 7473 445957';

    const dbCards = pageSections.coverages?.cards;
    const coverageCards = Array.isArray(dbCards) && dbCards.length > 0 ? dbCards : defaultCoverageCards;

    return (
        <>
            <Head title={`Buy Now - ${siteName}`} />
            <SiteLayout>
                {/* ========== BREADCRUMB + PAGE TITLE (dark section) ========== */}
                <MotionSection variant="fadeIn" className="bg-vbox-dark py-10 md:py-0">
                    <div className="mx-auto max-w-7xl px-4 lg:px-8 h-60 flex flex-col justify-center">
                        <nav className="mb-4 text-sm" aria-label="Breadcrumb">
                            <Link href="/" className="text-vbox-red hover:underline">Home</Link>
                            <span className="mx-1 text-vbox-red">&gt;</span>
                            <span className="text-white">Buy Now</span>
                        </nav>
                        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
                            {pageSections.hero?.title ?? 'Buy Now'}
                        </h1>
                        {(pageSections.hero?.body || pageSections.hero?.subtitle) && (
                            <p className="mt-3 max-w-2xl text-sm md:text-base text-white/80">
                                {pageSections.hero?.body ?? pageSections.hero?.subtitle}
                            </p>
                        )}
                    </div>
                </MotionSection>

                {/* ========== OUR COVERAGES - Let's Find Your Area ========== */}
                <MotionSection variant="none" className="pb-16 pt-4 md:pb-24 md:pt-8" style={{ backgroundColor: '#382728' }}>
                    <div className="mx-auto max-w-7xl px-4 lg:px-8">
                    <MotionReveal variant="silky">
                        <p className="mt-10 text-center text-sm font-medium uppercase tracking-[0.2em] text-vbox-red">{pageSections.coverages?.label ?? 'Our Coverages'}</p>
                        <h2 className="mt-2 text-center text-4xl font-bold text-white md:text-5xl lg:text-6xl">
                            {pageSections.coverages?.title ?? "Let's Find Your Area"}
                        </h2>
                    </MotionReveal>
                        <MotionStagger speed="cards" className="coverage-card-wrapper mt-10 mx-auto w-full max-w-[920px]">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
                                {coverageCards.slice(0, 3).map((card) => (
                                    <MotionStaggerItem key={card.title} variant="scaleIn" className="w-full max-w-[280px]">
                                    <CoverageStyleCard
                                        href={resolveCoverageCardLink(card)}
                                        image={card.image}
                                        title={card.title}
                                        imageAlt={card.title}
                                        className="mx-auto"
                                    />
                                    </MotionStaggerItem>
                                ))}
                            </div>
                            <div className="mt-4 flex flex-wrap justify-center gap-4">
                                {coverageCards.slice(3).map((card) => (
                                    <MotionStaggerItem key={card.title} variant="scaleIn" className="w-full max-w-[280px] sm:w-[calc(50%-0.5rem)] lg:w-[280px]">
                                    <CoverageStyleCard
                                        href={resolveCoverageCardLink(card)}
                                        image={card.image}
                                        title={card.title}
                                        imageAlt={card.title}
                                        className="mx-auto"
                                    />
                                    </MotionStaggerItem>
                                ))}
                            </div>
                        </MotionStagger>
                    </div>
                </MotionSection>

                {/* ========== FOOTER (same as Welcome) ========== */}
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
                                    <li><a href="/packages/united-kingdom" className="transition hover:text-white">United Kingdom</a></li>
                                    <li><a href="/packages/australia" className="transition hover:text-white">Australia</a></li>
                                    <li><a href="/packages/switzerland" className="transition hover:text-white">Switzerland</a></li>
                                    <li><a href="/packages/other-countries" className="transition hover:text-white">Other Countries</a></li>
                                    <li><a href="/packages/europe" className="transition hover:text-white">Europe</a></li>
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
                            <button
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
                                aria-label="Scroll to top"
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                            </button>
                        </div>
                    </div>
                </MotionSection>
            </SiteLayout>
        </>
    );
}
