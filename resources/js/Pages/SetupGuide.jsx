import { Head, Link, usePage } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import SiteLogo from '@/Components/SiteLogo';
import { MotionSection, MotionStagger, MotionStaggerItem, MotionReveal, MotionColumn } from '@/Components/motion';
import { getSiteName } from '@/utils/site';

export default function SetupGuide({ pageSections = {} }) {
    const { settings = {} } = usePage().props;
    const siteName = getSiteName(settings);
    const footerText = settings.footer_text ?? 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!';
    const contactPhone = settings.contact_phone ?? '+ 44 7473 445957';
    return (
        <>
            <Head title={`Setup Guide - ${siteName}`} />
            <SiteLayout>
                {/* ========== BREADCRUMB + TITLE (dark, subtle grid) ========== */}
                <MotionSection variant="fadeIn" className="relative overflow-hidden bg-vbox-dark py-10 md:py-14">
                    <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} aria-hidden />
                    <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
                        <nav className="mb-4 text-sm" aria-label="Breadcrumb">
                            <Link href="/" className="text-vbox-red hover:underline">Home</Link>
                            <span className="mx-1 text-white/60">&gt;</span>
                            <span className="text-white/90">Setup Guide</span>
                        </nav>
                        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">{pageSections.hero?.title ?? 'Setup Guide'}</h1>
                    </div>
                </MotionSection>

                {/* ========== INTRO + Connect V Box TV Box ========== */}
                <MotionSection variant="none" className="bg-gray-100 py-4 md:py-5">
                    <div className="mx-auto max-w-7xl px-4 lg:px-60">
                        <MotionColumn from="left">
                        <p className="max-w-3xl text-left text-xs text-gray-800 md:text-sm">
                            {pageSections.hero?.paragraph1 ?? pageSections.intro?.paragraph1 ?? 'V Box TV is an internet based Indian TV service in the UK. We provide the best 4K TV Set top Box which works flawlessly through the internet connection, simple as that. All you need is a broadband internet connection of 10 Mbit/s.'}
                        </p>
                        <p className="mt-3 text-left text-xs font-medium text-gray-800 md:text-sm">{pageSections.intro?.paragraph2 ?? 'V Box TV can be watched in two simple ways.'}</p>
                        <h2 className="mt-6 text-left text-base font-bold text-black md:text-lg">{pageSections.intro?.heading ?? '1. Connect V Box TV Box to Your TV'}</h2>
                        </MotionColumn>
                        <MotionReveal variant="softZoom" delay={0.08} className="mt-3 flex justify-center">
                            <img
                                src={pageSections.hero?.deviceImage ?? pageSections.intro?.deviceImage ?? '/images/device.png'}
                                alt={pageSections.hero?.deviceImageAlt ?? pageSections.intro?.deviceImageAlt ?? 'V Box TV set-top box rear panel showing Ethernet, HDMI, AV, and power ports'}
                                className="max-h-[140px] w-auto object-contain md:max-h-[180px]"
                            />
                        </MotionReveal>
                    </div>
                </MotionSection>

                {/* ========== THREE STEP CARDS ========== */}
                <MotionSection variant="none" className="bg-white py-12 md:py-16">
                    <div className="mx-auto max-w-4xl px-4 lg:px-8">
                        <MotionStagger speed="cards" className="grid gap-6 md:grid-cols-3 justify-items-center">
                            {(pageSections.steps?.items ?? [
                                { image: '/images/plug.png', title: 'Step 1', description: 'Connect the power adapter to the power port of TV Box.' },
                                { image: '/images/cable.png', title: 'Step 2', description: 'Connect the Audio and Video with TV Using HDMI cable.' },
                                { image: '/images/ethernet.png', title: 'Step 3', description: 'Connect the Internet Router using Ethernet Cable.' },
                            ]).map((step, i) => (
                                <MotionStaggerItem key={i} variant="scaleIn" className="w-full max-w-[240px] rounded-xl border-4 border-black bg-white p-5 shadow-md">
                                    <div className="flex justify-center">
                                        <img src={step.image} alt={step.title} className="h-28 w-auto object-contain md:h-36" />
                                    </div>
                                    <p className="mt-4 text-xl font-bold text-black">{step.title}</p>
                                    <p className="mt-2 text-sm text-gray-700">{step.description}</p>
                                </MotionStaggerItem>
                            ))}
                        </MotionStagger>
                    </div>
                </MotionSection>

                {/* ========== How to Install on Android ========== */}
                <MotionSection variant="none" className="bg-gray-100 py-12 md:py-16">
                    <div className="mx-auto max-w-7xl px-4 lg:px-8">
                        <MotionReveal variant="silky">
                        <h2 className="text-2xl font-bold text-black md:text-3xl">{pageSections.android_section?.title ?? 'How to Install on Android Devices'}</h2>
                        </MotionReveal>
                        <MotionStagger speed="list" className="mt-6 list-decimal space-y-3 pl-6 text-gray-800">
                            {(pageSections.android_section?.steps ?? [
                                'Download App',
                                'Install the application',
                                'Login into the App',
                            ]).map((step, i) => (
                                <MotionStaggerItem key={i} variant="silky" as="li">
                                    {typeof step === 'string'
                                        ? step
                                              .replace(/\s*—\s*https?:\/\/[^\s]+/i, '')
                                              .replace(/Download App\s+here/gi, 'Download App')
                                              .trim()
                                        : step}
                                </MotionStaggerItem>
                            ))}
                        </MotionStagger>
                    </div>
                </MotionSection>

                {/* ========== CTA BANNER (dark damask pattern) ========== */}
                <MotionSection variant="softZoom" className="relative overflow-hidden border-t border-vbox-dark-red/30 bg-[#0a0a0a] py-8 md:py-10">
                    <div
                        className="absolute inset-0 z-0 "
                        style={{
                            backgroundImage: `url(${pageSections.cta_banner?.backgroundImage ?? '/images/cta-damask.png'})`,
                            backgroundRepeat: 'repeat',
                            backgroundSize: 'auto',
                            imageRendering: 'crisp-edges',
                        }}
                        aria-hidden
                    />
                    <div className="relative z-10 mx-auto max-w-3xl px-4 text-center lg:px-8">
                        <h2 className="text-lg font-bold text-white md:text-xl lg:text-2xl">
                            {pageSections.cta_banner?.title ?? 'EXACTLY !! Convert any TV to SMART TV with V Box TV Box'}
                        </h2>
                        <p className="mt-2 text-sm text-white/90 md:text-base">
                            {pageSections.cta_banner?.subtitle ?? 'You can watch your favorite Indian TV channels LIVE in Ultra High Definition! Highly stable and reliable Indian TV in UK!'}
                        </p>
                        <Link
                            href={pageSections.cta_banner?.ctaUrl ?? '/buy-now'}
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-gray-100"
                        >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            {pageSections.cta_banner?.ctaText ?? 'Order Now'}
                        </Link>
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
