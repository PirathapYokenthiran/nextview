import { Head, Link, useForm, usePage } from '@inertiajs/react';
import SiteLayout from '@/Layouts/SiteLayout';
import SiteLogo from '@/Components/SiteLogo';
import { MotionSection, MotionStagger, MotionStaggerItem, MotionReveal, MotionColumn } from '@/Components/motion';
import { getSiteName } from '@/utils/site';

function IconLocation({ className = 'w-12 h-12' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    );
}
function IconPhone({ className = 'w-12 h-12' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
    );
}
function IconMail({ className = 'w-12 h-12' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    );
}

export default function Contact({ pageSections = {} }) {
    const { flash, settings = {} } = usePage().props;
    const siteName = getSiteName(settings);
    const footerText = settings.footer_text ?? 'VBox TV: Unlimited Channels, Anytime, Anywhere. Start Streaming Now!';
    const contactPhone = settings.contact_phone ?? '+ 44 7473 445957';
    const siteEmail = settings.site_email ?? 'support@vboxtv.com';
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('contact.store'));
    };

    return (
        <>
            <Head title={`Contact Us - ${siteName}`} />
            <SiteLayout>
                {/* ========== BREADCRUMB + PAGE TITLE ========== */}
                <MotionSection variant="fadeIn" className="bg-vbox-dark py-10 md:py-14">
                    <div className="mx-auto max-w-7xl px-4 lg:px-8">
                        <nav className="mb-4 text-sm" aria-label="Breadcrumb">
                            <Link href="/" className="text-vbox-red hover:underline">Home</Link>
                            <span className="mx-1 text-vbox-red">&gt;</span>
                            <span className="text-white">Contact Us</span>
                        </nav>
                        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">{pageSections.hero?.title ?? 'Contact Us'}</h1>
                    </div>
                </MotionSection>

                {/* ========== CONTACT - We always love to get in touch (3 cards, icons in corners) ========== */}
                <MotionSection variant="none" className="bg-white py-16 md:py-24">
                    <div className="mx-auto max-w-4xl px-4 lg:px-8">
                        <MotionReveal variant="silky">
                        <p className="text-center text-sm font-medium uppercase tracking-wide text-[#dc4646]">{pageSections.contact_intro?.label ?? 'Contact'}</p>
                        <h2 className="mt-2 text-center text-3xl font-bold text-black md:text-4xl">{pageSections.contact_intro?.title ?? 'We always love to get in touch'}</h2>
                        </MotionReveal>
                        <MotionStagger speed="cards" className="mt-12 grid gap-6 md:grid-cols-3">
                            {((pageSections.contact_cards?.cards) ?? [
                                { type: 'location', title: 'Location', lines: ['1485 Bayshore Blvd. Ste 154, San Francisco, CA 95124'] },
                                { type: 'phone', title: 'Phone', lines: ['+ 44 (20) 37690498', '+ 44 (20) 37690498', '+ 44 (20) 37690498'] },
                                { type: 'mail', title: 'Mail', lines: [] },
                            ]).map((card, i) => (
                                <MotionStaggerItem key={i} variant="softZoom" className="relative flex flex-col items-center rounded-xl bg-[#ebe5e4] px-5 py-8 text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
                                    {card.type === 'location' && <><IconLocation className="absolute left-3 top-3 h-8 w-8 text-[#dc4646] stroke-[2.5]" /><IconLocation className="absolute right-3 top-3 h-14 w-14 text-white opacity-80 stroke-2" /></>}
                                    {card.type === 'phone' && <><IconPhone className="absolute left-3 top-3 h-8 w-8 text-[#dc4646] stroke-[2.5]" /><IconPhone className="absolute right-3 top-3 h-14 w-14 text-white opacity-80 stroke-2" /></>}
                                    {card.type === 'mail' && <><IconMail className="absolute left-3 top-3 h-8 w-8 text-[#dc4646] stroke-[2.5]" /><IconMail className="absolute right-3 top-3 h-14 w-14 text-white opacity-80 stroke-2" /></>}
                                    <h3 className="mt-6 text-lg font-bold text-black">{card.title}</h3>
                                    {(Array.isArray(card.lines) && card.lines.length > 0
                                        ? card.lines
                                        : card.type === 'mail'
                                            ? [siteEmail, siteEmail]
                                            : []
                                    ).map((line, j) => (
                                        <p key={j} className={j === 0 ? 'mt-2 text-sm font-normal text-gray-800' : 'mt-0.5 text-sm font-normal text-gray-800'}>
                                            {line}
                                        </p>
                                    ))}
                                </MotionStaggerItem>
                            ))}
                        </MotionStagger>
                    </div>
                </MotionSection>

                {/* ========== MAP + CONTACT FORM ========== */}
                <MotionSection variant="none" className="py-0 bg-white">
                    <div className="mx-auto max-w-5xl px-4 lg:px-8">
                        <div className="grid min-h-[380px] lg:grid-cols-2 lg:min-h-[400px]">
                            {/* Left: Map */}
                            <MotionColumn from="left" className="flex min-h-[320px] overflow-hidden lg:min-h-[400px]">
                                <iframe
                                    title="Vbox TV location"
                                    src={pageSections.map_embed?.src ?? 'https://www.google.com/maps?q=1485+Bayshore+Blvd+%23154,+San+Francisco,+CA+94124&z=15&output=embed'}
                                    width="100%"
                                    height="400"
                                    style={{ border: 0, minHeight: '400px' }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="block min-h-[320px] w-full lg:min-h-[400px]"
                                />
                            </MotionColumn>
                            {/* Right: Form - header separate from input area */}
                            <MotionColumn from="right" delay={0.08} className="flex min-h-[320px] flex-col bg-white lg:min-h-[400px]">
                                {/* Form header - separate block */}
                                <div className="shrink-0 border-b border-gray-200 bg-white px-5 pt-6 pb-5 lg:px-8 lg:pt-8 lg:pb-6">
                                    {flash?.success && (
                                        <p className="mb-3 rounded-lg bg-green-100 p-3 text-sm text-green-800">{flash.success}</p>
                                    )}
                                    <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: '#D1453A' }}>
                                        {pageSections.form_intro?.label ?? 'Send us a message'}
                                    </p>
                                    <h2 className="mt-1.5 text-xl font-bold text-black md:text-2xl">{pageSections.form_intro?.title ?? 'We will be in touch shortly'}</h2>
                                    <p className="mt-3 text-sm leading-relaxed text-gray-700">
                                        {pageSections.form_intro?.description ?? "We'd love to hear from you! If you have any questions, comments, or feedback about our services, please don't hesitate to get in touch with us using one of the methods below."}
                                    </p>
                                </div>
                                {/* Form input area - separate block */}
                                <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-auto" style={{ backgroundColor: '#e0eded' }}>
                                    <div className="space-y-3 px-5 py-5 lg:px-8 lg:py-6">
                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <div>
                                                <label htmlFor="contact-name" className="mb-1 block text-sm font-medium text-gray-800">Name</label>
                                                <input
                                                    id="contact-name"
                                                    type="text"
                                                    value={data.name}
                                                    onChange={(e) => setData('name', e.target.value)}
                                                    className="w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-[#D1453A] focus:outline-none focus:ring-1 focus:ring-[#D1453A]"
                                                    placeholder="Name"
                                                    required
                                                />
                                                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                            </div>
                                            <div>
                                                <label htmlFor="contact-email" className="mb-1 block text-sm font-medium text-gray-800">Email</label>
                                                <input
                                                    id="contact-email"
                                                    type="email"
                                                    value={data.email}
                                                    onChange={(e) => setData('email', e.target.value)}
                                                    className="w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-[#D1453A] focus:outline-none focus:ring-1 focus:ring-[#D1453A]"
                                                    placeholder="Email"
                                                    required
                                                />
                                                {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                                            </div>
                                        </div>
                                        <div>
                                            <label htmlFor="contact-subject" className="mb-1 block text-sm font-medium text-gray-800">Subject</label>
                                            <input
                                                id="contact-subject"
                                                type="text"
                                                value={data.subject}
                                                onChange={(e) => setData('subject', e.target.value)}
                                                className="w-full rounded border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-[#D1453A] focus:outline-none focus:ring-1 focus:ring-[#D1453A]"
                                                placeholder="Subject"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-gray-800">Your message here</label>
                                            <textarea
                                                id="contact-message"
                                                rows={4}
                                                value={data.message}
                                                onChange={(e) => setData('message', e.target.value)}
                                                className="w-full resize-y rounded border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-[#D1453A] focus:outline-none focus:ring-1 focus:ring-[#D1453A]"
                                                placeholder="Your message here"
                                                required
                                            />
                                            {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                                        </div>
                                        <div>
                                            <button type="submit" disabled={processing} className="rounded px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: '#D1453A' }}>
                                                {processing ? 'Sending...' : 'Send Message Now'}
                                            </button>
                                        </div>
                                    </div>
                                </form>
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
