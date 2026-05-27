import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import SiteLayout from '@/Layouts/SiteLayout';
import SiteLogo from '@/Components/SiteLogo';
import { MotionSection, MotionStagger, MotionStaggerItem, MotionReveal, MotionColumn } from '@/Components/motion';
import { getSiteName } from '@/utils/site';

function ensureSingleFeatured(products = []) {
    let featuredUsed = false;

    return products.map((product) => {
        if (product.isFeatured && !featuredUsed) {
            featuredUsed = true;
            return product;
        }

        if (product.isFeatured) {
            return { ...product, isFeatured: false };
        }

        return product;
    });
}

function ProductCard({ product }) {
    const buyUrl = (product.buyUrl ?? '/contact').trim() || '/contact';
    const isExternal = /^https?:\/\//i.test(buyUrl);
    const feature1 = product.feature1 ?? 'FHD & SD Channels';
    const feature2 = product.feature2 ?? '4K/HD Quality Movies';
    const isFeatured = Boolean(product.isFeatured);

    return (
        <div
            className={`mx-auto flex w-full max-w-[320px] min-h-[530px] flex-col overflow-hidden bg-[#EDEDED] shadow-[0_2px_12px_rgba(0,0,0,0.08)] ${
                isFeatured
                    ? 'border-4 border-black shadow-[0_8px_24px_rgba(0,0,0,0.18)]'
                    : 'border-4 border-transparent'
            }`}
        >
            <div className="bg-[#E53935] px-3 py-2.5 text-center text-base font-semibold text-white">
                {product.referralBanner ?? 'Referral 2 Months Free'}
            </div>

            <div className="flex flex-1 flex-col px-4 pb-5 pt-4">
                <div className="flex h-32 items-center justify-center md:h-36">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="max-h-full max-w-full object-contain"
                    />
                </div>

                <h3 className="mt-4 text-center text-xl font-bold text-black">{product.title}</h3>
                <p className="mt-2 text-center text-sm leading-relaxed text-gray-500">
                    {product.description ?? 'Fast Activation. Anti Freeze Stable Technology. 99.99% Up-time Servers'}
                </p>

                <div className="mt-4 flex items-center rounded-md bg-white px-2 py-1 shadow-[0_1px_4px_rgba(0,0,0,0.08)]">
                    <span className="flex flex-1 items-center justify-center px-2 text-center text-xs font-medium leading-snug text-gray-900">
                        {feature1}
                    </span>
                    <span className="mx-1 h-4 w-px shrink-0 bg-gray-300" aria-hidden />
                    <span className="flex flex-1 items-center justify-center px-2 text-center text-xs font-medium leading-snug text-gray-900">
                        {feature2}
                    </span>
                </div>

                <div className="mt-4 flex justify-center">
                    {product.inStock ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5E9] px-3 py-1 text-sm font-medium text-[#2E7D32]">
                            In Stock
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE8E8] px-3 py-1 text-sm font-medium text-[#E53935]">
                            <span className="font-bold">✕</span> Out of Stock
                        </span>
                    )}
                </div>

                <p className="mt-4 text-center text-3xl font-bold text-[#E53935]">{product.priceDisplay}</p>

                <div className="mt-4 flex justify-center">
                    {isExternal ? (
                        <a
                            href={buyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-block rounded-md bg-black px-8 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-gray-900"
                        >
                            Buy Now
                        </a>
                    ) : (
                        <Link
                            href={buyUrl}
                            className="inline-block rounded-md bg-black px-8 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-gray-900"
                        >
                            Buy Now
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function BuyNowRegion({ region = {}, packagePage = {} }) {
    const { settings = {} } = usePage().props;
    const siteName = getSiteName(settings);
    const footerText = settings.footer_text ?? 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!';
    const contactPhone = settings.contact_phone ?? '+ 44 7473 445957';

    const regionTitle = region.title ?? 'Europe';
    const pageTitle = packagePage.title ?? `Our Affordable ${regionTitle} Package`;
    const tabs = packagePage.tabs ?? [];
    const [activeTab, setActiveTab] = useState(tabs[0]?.key ?? 'vbox');
    const [openFaq, setOpenFaq] = useState(0);

    useEffect(() => {
        setActiveTab(tabs[0]?.key ?? 'vbox');
    }, [region.slug, tabs]);

    const activeProducts = useMemo(() => {
        const tab = tabs.find((t) => t.key === activeTab) ?? tabs[0];
        return ensureSingleFeatured(tab?.products ?? []);
    }, [tabs, activeTab]);

    const trial = packagePage.trial ?? {};
    const faq = packagePage.faq ?? {};
    const faqItems = faq.items ?? [];

    const trialBg = trial.backgroundImage || '/images/person_1779701690.png';
    const trialShape = trial.shapeImage || '/images/shape.png';
    const primaryCtaUrl = (trial.primaryCtaUrl ?? '/contact').trim() || '/contact';
    const secondaryCtaUrl = (trial.secondaryCtaUrl ?? `tel:${contactPhone.replace(/\s/g, '')}`).trim();

    return (
        <>
            <Head title={`${pageTitle} - ${siteName}`} />
            <SiteLayout>
                {/* ========== PACKAGE DETAILS (standalone page) ========== */}
                <MotionSection variant="none" className="bg-white pb-16 pt-8 md:pb-20 md:pt-10">
                    <div className="mx-auto max-w-7xl px-4 lg:px-8">
                        <MotionReveal variant="silky">
                        <nav className="mb-6 text-sm" aria-label="Breadcrumb">
                            <Link href="/" className="text-vbox-red hover:underline">Home</Link>
                            <span className="mx-1 text-gray-400">&gt;</span>
                            <Link href="/buy-now" className="text-vbox-red hover:underline">Buy Now</Link>
                            <span className="mx-1 text-gray-400">&gt;</span>
                            <span className="text-gray-700">{pageTitle}</span>
                        </nav>

                        <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-[#E53935]">
                            {packagePage.label ?? 'PACKAGE DETAILS'}
                        </p>
                        <h1 className="mt-3 text-center text-2xl font-extrabold text-black md:text-3xl lg:text-[32px]">
                            {pageTitle}
                        </h1>
                        </MotionReveal>

                        <MotionReveal variant="fadeIn" delay={0.06}>
                        <div className="mt-10 border-b border-gray-200">
                            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
                                {tabs.map((tab) => {
                                    const isActive = tab.key === activeTab;
                                    return (
                                        <button
                                            key={tab.key}
                                            type="button"
                                            onClick={() => setActiveTab(tab.key)}
                                            className={`pb-3 text-base font-medium transition md:text-lg ${
                                                isActive
                                                    ? 'border-b-2 border-[#E53935] text-black'
                                                    : 'border-b-2 border-transparent text-gray-400 hover:text-gray-600'
                                            }`}
                                        >
                                            {tab.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        </MotionReveal>

                        {activeProducts.length > 0 ? (
                            <MotionStagger speed="cards" className="mx-auto mt-10 grid max-w-5xl grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-x-4 md:gap-y-6">
                                {activeProducts.map((product, index) => (
                                    <MotionStaggerItem key={`${product.title}-${index}`} variant="scaleIn">
                                        <ProductCard product={product} />
                                    </MotionStaggerItem>
                                ))}
                            </MotionStagger>
                        ) : (
                            <p className="mt-12 text-center text-gray-500">Packages for this category coming soon.</p>
                        )}
                    </div>
                </MotionSection>

                {/* ========== TRIAL CTA ========== */}
                <MotionSection variant="none" className="relative min-h-[420px] overflow-hidden bg-[#2a1818]">
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${trialBg})` }}
                    />
                    <div className="absolute inset-0 bg-black/40" aria-hidden />
                    <div
                        className="absolute inset-y-0 left-0 w-full max-w-[65%]"
                        style={{ background: 'linear-gradient(to right, rgba(30, 18, 18, 0.85), transparent)' }}
                        aria-hidden
                    />
                    <div
                        className="pointer-events-none absolute bottom-0 right-0 top-0 w-full max-w-[45%] bg-contain bg-right bg-no-repeat opacity-80"
                        style={{ backgroundImage: `url(${trialShape})` }}
                        aria-hidden
                    />

                    <MotionColumn from="left" className="relative z-10 mx-auto flex min-h-[420px] max-w-7xl flex-col justify-center px-4 py-16 lg:px-8">
                        {trial.label ? (
                            <p className="text-xs font-semibold uppercase tracking-wider text-[#E53935]">{trial.label}</p>
                        ) : null}
                        <h2 className={`max-w-xl text-2xl font-bold leading-tight text-white md:text-3xl lg:text-4xl${trial.label ? ' mt-2' : ''}`}>
                            {trial.title ?? "Start now. Don't hesitate to test our service"}
                        </h2>
                        <p className="mt-3 max-w-lg text-sm text-white/90 md:text-base">
                            {trial.subtitle ?? 'Test account. Get full access to all channels and VOD'}
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-4">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white/30 bg-white/10 text-white">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 6h20v12H2V6z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 20h8" />
                                </svg>
                            </span>
                            <div>
                                <p className="flex items-baseline gap-1">
                                    <span className="text-2xl font-bold text-[#E53935] md:text-3xl">
                                        {trial.pricePrefix ?? '£ free'}
                                    </span>
                                    <span className="text-base text-white/90">{trial.priceSuffix ?? '/ 1 Day'}</span>
                                </p>
                                <p className="mt-0.5 text-sm text-white/80">{trial.priceNote ?? '1 Day Test Satisfied'}</p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href={primaryCtaUrl}
                                className="inline-block rounded-md bg-[#5e9d8f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4f8a7d] md:px-8 md:text-base"
                            >
                                {trial.primaryCtaText ?? 'Test Now Our Service'}
                            </Link>
                            <a
                                href={secondaryCtaUrl}
                                className="inline-block rounded-md border border-[#C5A059] bg-black/50 px-5 py-3 text-sm font-medium text-white transition hover:bg-black/70 md:text-base"
                            >
                                {trial.secondaryCtaText ?? `Call: ${contactPhone} For Any Enquiry`}
                            </a>
                        </div>
                    </MotionColumn>
                </MotionSection>

                {/* ========== FAQ ========== */}
                <MotionSection variant="none" className="bg-white py-16 md:py-24">
                    <div className="mx-auto max-w-7xl px-4 lg:px-8">
                        <div className="grid gap-12 lg:grid-cols-5">
                            <MotionColumn from="left" className="lg:col-span-3">
                                <p className="text-sm font-medium uppercase tracking-wide text-[#E53935]">
                                    {faq.label ?? 'FAQ'}
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-black md:text-4xl">
                                    {faq.title ?? 'Find what you want to know'}
                                </h2>
                                <MotionStagger speed="list" className="mt-8 space-y-3">
                                    {faqItems.map((item, index) => (
                                        <MotionStaggerItem key={index} variant="silky" className="overflow-hidden rounded-xl border border-gray-200 bg-[#DAE3E4] shadow-sm">
                                        <div className="overflow-hidden rounded-xl border border-gray-200 bg-[#DAE3E4] shadow-sm">
                                            <button
                                                type="button"
                                                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                                                className="flex w-full items-center justify-between px-5 py-4 text-left font-medium text-black transition hover:bg-[#cfdadc]"
                                            >
                                                <span className="pr-4">{item.q}</span>
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow">
                                                    {openFaq === index ? '−' : '+'}
                                                </span>
                                            </button>
                                            {openFaq === index && (
                                                <div className="border-t border-gray-300/60 bg-[#DAE3E4] px-5 py-4 text-sm leading-relaxed text-gray-700">
                                                    {item.a}
                                                </div>
                                            )}
                                        </div>
                                        </MotionStaggerItem>
                                    ))}
                                </MotionStagger>
                            </MotionColumn>
                            <MotionColumn from="right" delay={0.1} className="hidden lg:col-span-2 lg:block">
                                <div className="sticky top-24 mt-10 lg:mt-14">
                                    <img
                                        src={faq.image ?? '/images/girl_1779532683.png'}
                                        alt="FAQ"
                                        className="mx-auto h-[560px] w-full max-w-md object-contain object-top lg:h-[720px] lg:max-w-xl"
                                    />
                                </div>
                            </MotionColumn>
                        </div>
                    </div>
                </MotionSection>

                <MotionSection as="footer" variant="fadeIn" className="relative border-t border-white/10 overflow-hidden" style={{ backgroundColor: 'rgb(10, 1, 2)' }}>
                    <div
                        className="absolute inset-0 opacity-70"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)',
                            backgroundSize: '72px 72px',
                        }}
                        aria-hidden
                    />
                    <div className="relative z-10 mx-auto w-full px-4 py-14 lg:px-8 lg:py-16">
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
