import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function ContactsShow({ message }) {
    const receivedAt = message?.created_at
        ? new Date(message.created_at).toLocaleString(undefined, {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
          })
        : '';
    const initial = (message?.name || '?').charAt(0).toUpperCase();

    const handleDelete = () => {
        if (window.confirm(`Delete message from "${message?.name}"? This cannot be undone.`)) {
            router.delete(`/admin/contacts/${message.id}`);
        }
    };

    return (
        <AdminLayout>
            <Head title={`Message from ${message?.name ?? 'Contact'}`} />
            <div className="mx-auto max-w-3xl space-y-8">
                {/* Hero */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-10 shadow-[0_20px_50px_rgba(15,23,42,0.4)] md:px-8 md:py-12">
                    <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl font-bold text-white backdrop-blur-sm ring-2 ring-white/20">
                                {initial}
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Contact message</p>
                                <h1 className="mt-1 text-2xl font-bold text-white md:text-3xl">{message?.name ?? '—'}</h1>
                                <a
                                    href={`mailto:${message?.email}`}
                                    className="mt-1 inline-block text-slate-200/90 underline decoration-slate-400/50 hover:text-white hover:decoration-white/60"
                                >
                                    {message?.email}
                                </a>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <Link
                                href="/admin/contacts"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
                            >
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Back
                            </Link>
                            {message?.email && (
                                <a
                                    href={`mailto:${message.email}${message.subject ? `?subject=Re: ${encodeURIComponent(message.subject)}` : ''}`}
                                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:from-emerald-600 hover:to-emerald-700"
                                >
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    Reply
                                </a>
                            )}
                            <button
                                type="button"
                                onClick={handleDelete}
                                className="inline-flex items-center gap-2 rounded-xl border border-red-300/50 bg-red-500/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500/30"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                    <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-64 bg-vbox-red/15 blur-3xl translate-x-1/4" />
                </div>

                {/* Subject card */}
                {message?.subject && (
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_4px_24px_rgba(15,23,42,0.06)]">
                        <div className="flex items-center gap-2">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                </svg>
                            </span>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Subject</p>
                                <p className="mt-0.5 text-slate-800 font-medium">{message.subject}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Message body */}
                <div className="rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_24px_rgba(15,23,42,0.06)] overflow-hidden">
                    <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Message</p>
                    </div>
                    <div className="p-6">
                        <p className="whitespace-pre-wrap text-slate-800 leading-relaxed">{message?.message}</p>
                    </div>
                </div>

                {/* Meta footer */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/50 px-5 py-4">
                    <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200/80 text-slate-500">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </span>
                        <div>
                            <p className="text-xs font-medium text-slate-500">Received</p>
                            <p className="text-sm font-medium text-slate-700">{receivedAt}</p>
                        </div>
                    </div>
                    <Link
                        href="/admin/contacts"
                        className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                        ← All messages
                    </Link>
                </div>
            </div>
        </AdminLayout>
    );
}
