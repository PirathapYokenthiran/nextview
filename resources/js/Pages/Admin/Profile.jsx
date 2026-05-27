import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

const inputBase =
    'w-full rounded-xl border border-slate-200/90 bg-white/90 px-4 py-2.5 pl-11 text-slate-800 placeholder-slate-400 shadow-sm transition duration-200 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:shadow-md';

export default function Profile({ user }) {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        setData((current) => ({
            ...current,
            name: user?.name ?? '',
            email: user?.email ?? '',
        }));
    }, [user?.name, user?.email, setData]);

    return (
        <AdminLayout>
            <Head title="Admin Profile" />
            <div className="mx-auto max-w-2xl space-y-8">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-10 shadow-[0_20px_50px_rgba(15,23,42,0.4)] md:px-8 md:py-12">
                    <div className="relative z-10 flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-vbox-red to-amber-400 text-white shadow-lg ring-2 ring-white/10">
                            <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Account</p>
                            <h1 className="text-2xl font-bold text-white md:text-3xl">Admin Profile</h1>
                            <p className="mt-1 text-sm text-slate-200/90">Update your name, login email and password.</p>
                        </div>
                    </div>
                    {flash?.success && (
                        <div className="relative z-10 mt-4 rounded-xl bg-emerald-400/20 px-4 py-3 ring-1 ring-emerald-300/40 backdrop-blur-sm">
                            <p className="text-sm font-medium text-emerald-100">{flash.success}</p>
                        </div>
                    )}
                    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-64 bg-vbox-red/20 blur-3xl -translate-x-10" />
                </div>

                <div className="relative rounded-2xl bg-gradient-to-br from-slate-100/90 via-emerald-50/60 to-slate-100/90 p-4 md:p-5 shadow-inner">
                <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white via-emerald-50/30 to-slate-50/80 shadow-[0_8px_30px_rgba(15,23,42,0.08),0_0_0_1px_rgba(15,23,42,0.03)]">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)] pointer-events-none" />
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            post('/admin/profile', {
                                preserveScroll: true,
                                onSuccess: () => {
                                    reset('password', 'password_confirmation');
                                },
                            });
                        }}
                        className="relative"
                    >
                        <div className="border-b border-slate-200/80 bg-gradient-to-b from-emerald-50/40 to-transparent p-4 md:p-5">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 shadow-sm ring-1 ring-emerald-200/60">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-800">Profile</h2>
                                    <p className="text-xs text-slate-500">Your account details</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">Name (username)</label>
                                    <div className="relative">
                                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4 21a2 2 0 012-2h12a2 2 0 012 2v-1.5a.75.75 0 00-1.5 0V21H4v-1.5z" />
                                            </svg>
                                        </span>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={inputBase}
                                            placeholder="Your display name"
                                        />
                                    </div>
                                    {errors.name && <p className="mt-1.5 text-sm font-medium text-red-600">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                                    <div className="relative">
                                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                            </svg>
                                        </span>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className={inputBase}
                                            placeholder="admin@example.com"
                                            autoComplete="email"
                                        />
                                    </div>
                                    {errors.email && <p className="mt-1.5 text-sm font-medium text-red-600">{errors.email}</p>}
                                    <p className="mt-1.5 text-xs text-slate-500">This email is used for admin login.</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-b from-amber-50/30 to-transparent p-4 md:p-5">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-600 shadow-sm ring-1 ring-amber-200/60">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                    </svg>
                                </div>
                                <div>
                                    <h2 className="text-sm font-semibold text-slate-800">Security</h2>
                                    <p className="text-xs text-slate-500">Change your password</p>
                                </div>
                            </div>
                            <p className="mb-3 text-xs text-slate-500">Leave both fields blank to keep your current password.</p>
                            <div className="space-y-4">
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">New password</label>
                                    <div className="relative">
                                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                                            </svg>
                                        </span>
                                        <input
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className={inputBase}
                                            placeholder="Leave blank to keep current"
                                            autoComplete="new-password"
                                        />
                                    </div>
                                    {errors.password && <p className="mt-1.5 text-sm font-medium text-red-600">{errors.password}</p>}
                                </div>
                                <div>
                                    <label className="mb-1 block text-sm font-medium text-slate-700">Confirm new password</label>
                                    <div className="relative">
                                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </span>
                                        <input
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            className={inputBase}
                                            placeholder="Confirm new password"
                                            autoComplete="new-password"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200/80 bg-gradient-to-r from-slate-50 to-slate-100/80 px-4 py-4 md:px-6 shadow-[0_-4px_20px_rgba(15,23,42,0.04)]">
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-900/20 transition hover:bg-slate-700 hover:shadow-lg hover:shadow-slate-900/25 disabled:opacity-60"
                            >
                                {processing ? (
                                    <>
                                        <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                        </svg>
                                        Updating…
                                    </>
                                ) : (
                                    <>
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                        </svg>
                                        Update profile
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
                </div>
            </div>
        </AdminLayout>
    );
}
