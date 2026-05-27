import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';

const typeColors = {
    announcement: 'bg-blue-100 text-blue-800',
    offer: 'bg-amber-100 text-amber-800',
    news: 'bg-emerald-100 text-emerald-800',
    notice: 'bg-slate-100 text-slate-800',
};

export default function PopupsIndex({ popups, typeLabels }) {
    const pagination = popups?.links;
    const data = popups?.data ?? popups ?? [];

    const getPageLabel = (label) => {
        if (!label) return '';
        if (label.includes('Previous')) return 'Previous';
        if (label.includes('Next')) return 'Next';
        // remove HTML entities like &laquo; &raquo;
        return label.replace(/&laquo;|&raquo;/g, '').trim();
    };

    const handleDelete = (id, title) => {
        if (window.confirm(`Delete "${title}"?`)) {
            router.delete(`/admin/popups/${id}`);
        }
    };

    return (
        <AdminLayout>
            <Head title="Popups & Announcements" />
            <div className="space-y-8">
                {/* Hero header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-10 shadow-[0_20px_50px_rgba(15,23,42,0.4)] md:px-8 md:py-12">
                    <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-vbox-red to-amber-400 text-2xl shadow-lg ring-2 ring-white/10">
                                📢
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Website popups</p>
                                <h1 className="text-2xl font-bold text-white md:text-3xl">Popups & Announcements</h1>
                                <p className="mt-1 text-sm text-slate-200/90">Manage offers, news, notices and announcements shown on the site.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            {data.length > 0 && (
                                <div className="rounded-xl bg-black/30 px-4 py-3 ring-1 ring-white/10">
                                    <p className="text-[11px] uppercase tracking-wide text-slate-200/70">Total</p>
                                    <p className="text-xl font-semibold text-white">{popups?.total ?? data.length}</p>
                                </div>
                            )}
                            <Link
                                href="/admin/popups/create"
                                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-500"
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Add popup
                            </Link>
                        </div>
                    </div>
                    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-64 bg-vbox-red/20 blur-3xl -translate-x-10" />
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.06)]">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-900">
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Type</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Title</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Starts</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Ends</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Status</th>
                                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-200">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.map((popup) => (
                                <tr key={popup.id} className="transition-colors hover:bg-slate-50/80">
                                    <td className="px-5 py-4">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${typeColors[popup.popup_type] || typeColors.notice}`}>
                                            {typeLabels?.[popup.popup_type] ?? popup.popup_type}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 font-medium text-slate-800 max-w-[240px] truncate" title={popup.title}>{popup.title}</td>
                                    <td className="px-5 py-4 text-slate-500">
                                        {popup.start_date ? new Date(popup.start_date).toLocaleDateString() : '—'}
                                    </td>
                                    <td className="px-5 py-4 text-slate-500">
                                        {popup.end_date ? new Date(popup.end_date).toLocaleDateString() : '—'}
                                    </td>
                                    <td className="px-5 py-4">
                                        {popup.status ? (
                                            <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">Active</span>
                                        ) : (
                                            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">Inactive</span>
                                        )}
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link
                                                href={`/admin/popups/${popup.id}/edit`}
                                                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-700"
                                            >
                                                Edit
                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                </svg>
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(popup.id, popup.title)}
                                                className="inline-flex items-center rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {pagination && pagination.length > 1 && (
                    <div className="flex gap-2 flex-wrap">
                                {pagination.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url || '#'}
                                className={`px-3 py-1 rounded border text-sm ${
                                    link.active ? 'bg-slate-800 text-white border-slate-800' : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                                }`}
                            >
                                {getPageLabel(link.label)}
                            </Link>
                        ))}
                    </div>
                )}

                {(!data || data.length === 0) && (
                    <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 px-6 py-20 text-center">
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 text-4xl">
                            📢
                        </div>
                        <h3 className="mt-6 text-lg font-semibold text-slate-700">No popups yet</h3>
                        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                            Create announcements, offers, news or notices to show on your website.
                        </p>
                        <Link
                            href="/admin/popups/create"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
                        >
                            Add your first popup
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </Link>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
