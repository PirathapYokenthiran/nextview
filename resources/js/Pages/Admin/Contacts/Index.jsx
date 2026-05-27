import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

export default function ContactsIndex({ messages, unreadCount = 0 }) {
    const flash = usePage().props.flash;
    const pagination = messages?.links;
    const data = messages?.data ?? messages ?? [];

    const handleDelete = (id, name) => {
        if (window.confirm(`Delete message from "${name}"? This cannot be undone.`)) {
            router.delete(`/admin/contacts/${id}`);
        }
    };

    return (
        <AdminLayout>
            <Head title="Contact Messages" />
            <div className="space-y-8">
                {flash?.success ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                        {flash.success}
                    </div>
                ) : null}

                {/* Hero header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-10 shadow-[0_20px_50px_rgba(15,23,42,0.4)] md:px-8 md:py-12">
                    <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-vbox-red to-amber-400 text-2xl shadow-lg ring-2 ring-white/10">
                                ✉️
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Inbox</p>
                                <h1 className="text-2xl font-bold text-white md:text-3xl">Contact Messages</h1>
                                <p className="mt-1 text-sm text-slate-200/90">Messages submitted from the Contact page.</p>
                            </div>
                        </div>
                        {data.length > 0 && (
                            <div className="flex gap-3">
                                {unreadCount > 0 ? (
                                    <div className="rounded-xl bg-red-500/20 px-4 py-3 ring-1 ring-red-400/30">
                                        <p className="text-[11px] uppercase tracking-wide text-red-100/80">New</p>
                                        <p className="text-xl font-semibold text-white">{unreadCount}</p>
                                    </div>
                                ) : null}
                                <div className="rounded-xl bg-black/30 px-4 py-3 ring-1 ring-white/10">
                                    <p className="text-[11px] uppercase tracking-wide text-slate-200/70">Total</p>
                                    <p className="text-xl font-semibold text-white">{messages?.total ?? data.length}</p>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-64 bg-vbox-red/20 blur-3xl -translate-x-10" />
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.06)]">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 bg-slate-900">
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Name</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Email</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Subject</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Date</th>
                                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-200">Status</th>
                                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-200">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.map((msg) => (
                                <tr
                                    key={msg.id}
                                    className={`transition-colors hover:bg-slate-50/80 ${!msg.is_read ? 'bg-red-50/30' : ''}`}
                                >
                                    <td className="px-5 py-4 font-medium text-slate-800">{msg.name}</td>
                                    <td className="px-5 py-4 text-slate-600">{msg.email}</td>
                                    <td className="max-w-[200px] truncate px-5 py-4 text-slate-600" title={msg.subject || undefined}>
                                        {msg.subject || '—'}
                                    </td>
                                    <td className="px-5 py-4 text-slate-500">{new Date(msg.created_at).toLocaleDateString()}</td>
                                    <td className="px-5 py-4">
                                        {!msg.is_read ? (
                                            <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                                                New
                                            </span>
                                        ) : null}
                                    </td>
                                    <td className="px-5 py-4 text-right">
                                        <div className="inline-flex items-center gap-2">
                                            <Link
                                                href={`/admin/contacts/${msg.id}`}
                                                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-700"
                                            >
                                                View
                                                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                </svg>
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => handleDelete(msg.id, msg.name)}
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

                {pagination && (
                    <div className="flex flex-wrap gap-2">
                        {pagination.map((link, i) => {
                            const rawLabel = String(link.label || '').toLowerCase();
                            let labelText = link.label;

                            if (rawLabel.includes('previous')) {
                                labelText = 'Previous';
                            } else if (rawLabel.includes('next')) {
                                labelText = 'Next';
                            } else {
                                labelText = String(link.label || '')
                                    .replace(/&laquo;|&raquo;/gi, '')
                                    .trim();
                            }

                            return (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={`rounded border px-3 py-1 text-sm ${
                                        link.active
                                            ? 'border-slate-800 bg-slate-800 text-white'
                                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                                    }`}
                                >
                                    {labelText || link.label}
                                </Link>
                            );
                        })}
                    </div>
                )}

                {(!data || data.length === 0) && (
                    <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 px-6 py-20 text-center">
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 text-4xl">
                            ✉️
                        </div>
                        <h3 className="mt-6 text-lg font-semibold text-slate-700">No messages yet</h3>
                        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                            Messages submitted from the Contact page will appear here.
                        </p>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
