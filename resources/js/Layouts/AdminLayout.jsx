import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminLayout({ children }) {
    const { url } = usePage();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [backModalOpen, setBackModalOpen] = useState(false);

    const nav = [
        { href: '/admin', label: 'Dashboard' },
        { href: '/admin/settings', label: 'General Settings' },
        { href: '/admin/pages', label: 'Pages' },
        { href: '/admin/region-packages', label: 'Package Details' },
        { href: '/admin/popups', label: 'Popups & Announcements' },
        { href: '/admin/contacts', label: 'Contact Messages' },
        { href: '/admin/profile', label: 'Admin Profile' },
    ];

    return (
        <div className="min-h-screen bg-slate-100 flex">
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-20 bg-black/50 md:hidden"
                    aria-label="Close menu"
                />
            )}
            <aside className={`w-64 bg-slate-900 text-white flex flex-col fixed inset-y-0 left-0 z-30 transform transition-transform md:transform-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                <div className="p-4 border-b border-slate-800">
                    <Link href="/admin" className="text-lg font-bold text-white">
                        Admin Panel
                    </Link>
                </div>
                <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto overflow-x-hidden scrollbar-hide">
                    {nav.map(({ href, label }) => {
                        const active = url === href || (href !== '/admin' && url.startsWith(href));
                        return (
                            <Link
                                key={href}
                                href={href}
                                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                                    active
                                        ? 'bg-slate-800 text-white shadow-sm ring-1 ring-emerald-400/40'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`}
                            >
                                <span>{label}</span>
                                {active && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                )}
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-3 border-t border-slate-800">
                    <button
                        type="button"
                        onClick={() => setBackModalOpen(true)}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition"
                    >
                        <span>← Back to site</span>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                            Preview
                        </span>
                    </button>
                </div>
            </aside>
            <div className="flex-1 pl-0 md:pl-64 flex flex-col min-h-screen min-h-0">
                <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between md:px-6 md:py-4">
                    <button
                        type="button"
                        onClick={() => setSidebarOpen((o) => !o)}
                        className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 md:hidden"
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                    <h1 className="text-lg font-semibold text-slate-800">Admin</h1>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="text-sm text-slate-600 hover:text-slate-900"
                    >
                        Log out
                    </Link>
                </header>
                <main className="flex-1 p-4 md:p-6 overflow-y-auto overflow-x-hidden scrollbar-hide min-h-0">
                    {children}
                </main>
            </div>

            {/* Back to site modal */}
            {backModalOpen && (
                <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="relative w-full max-w-md rounded-2xl border border-slate-700/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 px-6 py-5 shadow-[0_24px_80px_rgba(15,23,42,0.9)]">
                        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-emerald-500/10 blur-3xl" />
                        <div className="relative z-10 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-sm text-emerald-300 ring-1 ring-emerald-500/40">
                                    ⬅
                                </div>
                                <div>
                                    <h2 className="text-base font-semibold text-white">
                                        Leave admin and go back to site?
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-300">
                                        You can return to this dashboard anytime from the menu. Your latest changes are already saved.
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setBackModalOpen(false)}
                                    className="rounded-lg border border-slate-600 bg-slate-800 px-3.5 py-1.5 text-xs font-medium text-slate-200 shadow-sm hover:bg-slate-700"
                                >
                                    Stay here
                                </button>
                                <Link
                                    href="/"
                                    className="rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-sm hover:bg-emerald-400"
                                >
                                    Go to website
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
