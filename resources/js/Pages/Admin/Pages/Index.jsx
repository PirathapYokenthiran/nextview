import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

const pageIcons = {
    welcome: '🏠',
    'about-us': '📄',
    'buy-now': '🛒',
    'setup-guide': '📋',
    'channel-list': '📺',
    contact: '✉️',
    services: '⚙️',
};

function getPageIcon(slug) {
    return pageIcons[slug] || '📃';
}

function MainPageCard({ page }) {
    return (
        <Link
            href={`/admin/pages/${page.id}/edit`}
            className="group relative flex overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-200 hover:shadow-lg"
        >
            <div className="flex flex-1 flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-2xl shadow-inner group-hover:bg-slate-800">
                        <span className="text-white">{getPageIcon(page.slug)}</span>
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                        {page.sections_count} sections
                    </span>
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">{page.title}</h3>
                    <p className="mt-1 font-mono text-xs text-slate-500">/{page.slug}</p>
                </div>
                <span className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white group-hover:bg-emerald-500">
                    Edit this page
                </span>
            </div>
        </Link>
    );
}

export default function PagesIndex({ pages }) {
    return (
        <AdminLayout>
            <Head title="Pages" />
            <div className="space-y-10">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-10 md:px-8 md:py-12">
                    <div className="relative z-10">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Manage content</p>
                        <h1 className="mt-1 text-2xl font-bold text-white md:text-3xl">Main pages</h1>
                        <p className="mt-2 max-w-2xl text-sm text-slate-200/90">
                            Home, About, Buy Now, Services, Setup Guide, Channel List and Contact — edit each page here.
                            Region package pages (EU, UK, etc.) are under Package Details in the sidebar.
                        </p>
                    </div>
                </div>

                {pages?.length > 0 ? (
                    <section className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {pages.map((page) => (
                                <MainPageCard key={page.id} page={page} />
                            ))}
                        </div>
                    </section>
                ) : null}
            </div>
        </AdminLayout>
    );
}
