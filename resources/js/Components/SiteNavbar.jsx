import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import SiteLogo from '@/Components/SiteLogo';

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/buy-now', label: 'Buy Now' },
    { href: '/services', label: 'Services' },
    { href: '/setup-guide', label: 'Setup Guide' },
    { href: '/channel-list', label: 'Channel List' },
    { href: '/contact', label: 'Contact' },
];

export default function SiteNavbar() {
    const { url } = usePage();
    const isAboutUs = url === '/about-us' || url.startsWith('/about-us');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchClosing, setSearchClosing] = useState(false);
    const [modalSearchQuery, setModalSearchQuery] = useState('');

    const closeSearchModal = () => {
        setSearchClosing(true);
        setTimeout(() => {
            setSearchOpen(false);
            setSearchClosing(false);
        }, 300);
    };

    const headerClass = isAboutUs
        ? 'relative sticky top-0 z-50 border-b border-gray-200 backdrop-blur-sm bg-white'
        : 'relative sticky top-0 z-50 border-b border-white/10 backdrop-blur-sm bg-[rgb(10,1,2)]';
    const innerClass = isAboutUs
        ? 'mx-auto flex w-full items-center justify-between gap-4 px-4 py-6 lg:px-8 bg-white'
        : 'mx-auto flex w-full items-center justify-between gap-4 px-4 py-6 lg:px-8 bg-[rgb(10,1,2)]';
    const navLinkClass = (isActive) => {
        if (isAboutUs) return isActive ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900';
        return isActive ? 'bg-white/10 text-white' : 'text-white/80 hover:bg-white/5 hover:text-white';
    };
    const iconBtnClass = isAboutUs ? 'rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900' : 'rounded-lg p-2 text-white/80 transition hover:bg-white/5 hover:text-white';
    const mobileMenuClass = isAboutUs
        ? 'absolute left-0 right-0 top-full border-t border-gray-200 bg-white px-4 py-4 md:hidden'
        : 'absolute left-0 right-0 top-full border-t border-white/10 bg-vbox-dark px-4 py-4 md:hidden';
    const mobileLinkClass = isAboutUs ? 'rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900' : 'rounded-lg px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white';

    return (
        <>
            <header className={headerClass}>
                <div className={innerClass}>
                    <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
                        <SiteLogo variant="nav" isLightBg={isAboutUs} />
                    </Link>
                    <div className="flex items-center gap-4 md:gap-6">
                        <nav className="hidden items-center gap-1 md:flex">
                            {navLinks.map(({ href, label }) => {
                                const isActive = url === href || (href !== '/' && url.startsWith(href));
                                return (
                                    <Link
                                        key={href}
                                        href={href}
                                        className={`rounded-lg px-4 py-2 text-base font-medium transition-colors ${navLinkClass(isActive)}`}
                                    >
                                        {label}
                                    </Link>
                                );
                            })}
                        </nav>
                        <button type="button" className={isAboutUs ? 'rounded-lg p-2 text-gray-700 md:hidden' : 'rounded-lg p-2 text-white md:hidden'} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {mobileMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                            </svg>
                        </button>
                        <div className="flex items-center gap-5">
                            <button className={`relative ${iconBtnClass}`} aria-label="Cart">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-vbox-red text-[10px] font-bold text-white">0</span>
                            </button>
                            <button type="button" onClick={() => setSearchOpen(true)} className={iconBtnClass} aria-label="Search">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </button>
                            <Link href="/buy-now" className="rounded-lg bg-vbox-red px-7 py-4 text-sm font-semibold text-white transition hover:bg-vbox-red-bright">Get Started</Link>
                        </div>
                    </div>
                </div>
                {mobileMenuOpen && (
                    <div className={mobileMenuClass} style={!isAboutUs ? { backgroundColor: 'rgb(10,1,2)' } : undefined}>
                        <div className="flex flex-col gap-1">
                            {navLinks.map(({ href, label }) => (
                                <Link key={href} href={href} onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass}>
                                    {label}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </header>

            {/* Search modal – slides up from bottom, slides down when closing */}
            {(searchOpen || searchClosing) && (
                <div className="fixed inset-0 z-[100] flex items-end justify-center">
                    <button type="button" className={`absolute inset-0 bg-black/60 transition duration-300 ${searchClosing ? 'opacity-0' : ''}`} aria-label="Close search" onClick={closeSearchModal} />
                    <div
                        className="relative w-full max-w-2xl rounded-t-2xl bg-white px-8 pt-5 pb-8 shadow-xl sm:rounded-t-3xl"
                        style={{ animation: searchClosing ? 'searchSlideDown 0.3s ease-in forwards' : 'searchSlideUp 0.3s ease-out forwards' }}
                    >
                        <div className="flex items-center justify-between border-b border-gray-300 pb-4 mb-5">
                            <h3 className="text-xl font-bold text-gray-900">Search Your Query</h3>
                            <button type="button" onClick={closeSearchModal} className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700" aria-label="Close">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                        </div>
                        <div className="flex">
                            <input
                                type="text"
                                placeholder="Search Here"
                                value={modalSearchQuery}
                                onChange={(e) => setModalSearchQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && closeSearchModal()}
                                className="flex-1 rounded-l-lg border border-r-0 border-gray-200 bg-gray-100 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-500 focus:border-vbox-red focus:outline-none focus:ring-0"
                                autoFocus
                            />
                            <button type="button" onClick={closeSearchModal} className="rounded-r-lg bg-vbox-red px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-vbox-red-bright">
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <style>{`
                @keyframes searchSlideUp { from { transform: translateY(100%); opacity: 0.9; } to { transform: translateY(0); opacity: 1; } }
                @keyframes searchSlideDown { from { transform: translateY(0); opacity: 1; } to { transform: translateY(100%); opacity: 0.9; } }
            `}</style>
        </>
    );
}
