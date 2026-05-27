import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const defaultSettings = {
    site_name: '',
    site_email: '',
    contact_phone: '',
    footer_text: '',
    site_logo: '',
};

export default function Settings({ settings: initialSettings }) {
    const page = usePage();
    const { flash, settings: liveSettings } = page.props;
    const serverSettings = { ...defaultSettings, ...(liveSettings || initialSettings || {}) };

    const { data, setData, post, processing, errors, reset } = useForm({
        ...serverSettings,
    });
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [removingLogo, setRemovingLogo] = useState(false);
    const [removeLogoOpen, setRemoveLogoOpen] = useState(false);

    const syncForm = (nextSettings) => {
        reset({
            ...defaultSettings,
            ...nextSettings,
        });
    };

    useEffect(() => {
        syncForm(serverSettings);
    }, [liveSettings?.site_logo, liveSettings?.site_name, liveSettings?.site_email, liveSettings?.contact_phone, liveSettings?.footer_text]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/settings', {
            preserveScroll: true,
            preserveState: false,
            onSuccess: ({ props }) => syncForm(props.settings),
        });
    };

    const handleLogoUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploadingLogo(true);
        const formData = new FormData();
        formData.append('image', file);

        router.post('/admin/settings/logo', formData, {
            forceFormData: true,
            preserveScroll: true,
            preserveState: false,
            onSuccess: ({ props }) => syncForm(props.settings),
            onFinish: () => setUploadingLogo(false),
        });

        e.target.value = '';
    };

    const handleRemoveLogo = () => {
        setRemovingLogo(true);
        setData('site_logo', '');

        router.delete('/admin/settings/logo', {
            preserveScroll: true,
            preserveState: false,
            onSuccess: ({ props }) => {
                setRemoveLogoOpen(false);
                syncForm(props.settings);
            },
            onError: () => syncForm(serverSettings),
            onFinish: () => setRemovingLogo(false),
        });
    };

    const siteLogo = (data.site_logo || '').trim();

    useEffect(() => {
        if (!removeLogoOpen) return undefined;
        const onKey = (e) => {
            if (e.key === 'Escape') setRemoveLogoOpen(false);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [removeLogoOpen]);

    const headerBrandPreview = () => {
        if (siteLogo) {
            return (
                <img
                    key={siteLogo}
                    src={siteLogo}
                    alt=""
                    className="max-h-16 w-auto max-w-[340px] sm:max-h-[4.75rem] object-contain object-left"
                />
            );
        }
        return (
            <>
                <span className="mr-1 text-vbox-red">✔</span>
                <span className="text-lg font-bold">{data.site_name || 'Your site name'}</span>
            </>
        );
    };

    const footerBrandPreview = () => {
        if (siteLogo) {
            return (
                <img
                    key={siteLogo}
                    src={siteLogo}
                    alt=""
                    className="max-h-[4.75rem] w-auto max-w-[380px] sm:max-h-20 object-contain object-left"
                />
            );
        }
        return <p className="font-semibold">{data.site_name || 'Your site name'}</p>;
    };

    return (
        <AdminLayout>
            <Head title="General Settings" />
            <div className="space-y-8">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-5 shadow-[0_20px_50px_rgba(15,23,42,0.55)]">
                    <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-vbox-red to-amber-400 text-base shadow-md text-white ring-2 ring-white/10">
                                ⚙️
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white sm:text-2xl">General Settings</h2>
                                <p className="text-sm text-slate-200/90">
                                    Site logo image, display name, contact details and footer copy used on public pages.
                                </p>
                            </div>
                        </div>
                        {flash?.success && (
                            <div className="rounded-full bg-emerald-400/15 px-4 py-2 text-xs font-medium text-emerald-200 shadow-sm ring-1 ring-emerald-300/40 backdrop-blur">
                                {flash.success}
                            </div>
                        )}
                    </div>
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 left-0 h-24 w-48 -translate-x-10 bg-vbox-red/20 blur-3xl" />
                </div>

                <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 rounded-3xl border border-slate-200/80 bg-white/95 px-7 py-10 shadow-[0_26px_65px_rgba(15,23,42,0.14)]"
                    >
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                            Branding & contact
                        </h3>

                        <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <label className="block text-sm font-medium text-slate-800">Site logo</label>
                                {errors.site_logo && <span className="text-xs font-medium text-red-600">{errors.site_logo}</span>}
                            </div>
                            <p className="text-xs text-slate-500">
                                PNG, JPG, GIF or WebP. Shown in the header and footer. When empty, the logo falls back to ✔ plus
                                the site name below.
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                                <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50">
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/jpg,image/gif,image/webp"
                                        className="hidden"
                                        onChange={handleLogoUpload}
                                        disabled={uploadingLogo || removingLogo}
                                    />
                                    {uploadingLogo ? 'Uploading…' : 'Upload image'}
                                </label>
                                {siteLogo && (
                                    <button
                                        type="button"
                                        onClick={() => setRemoveLogoOpen(true)}
                                        disabled={uploadingLogo || removingLogo}
                                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-800 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        Remove logo
                                    </button>
                                )}
                            </div>
                            {siteLogo && (
                                <div className="mt-2 flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                                    <img
                                        key={siteLogo}
                                        src={siteLogo}
                                        alt="Logo preview"
                                        className="max-h-20 w-auto max-w-[360px] object-contain"
                                    />
                                    <span className="truncate text-xs text-slate-500" title={siteLogo}>
                                        {siteLogo}
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="space-y-5 lg:grid lg:grid-cols-2 lg:gap-8 lg:space-y-0">
                            <Field
                                label="Site name"
                                description="Used for page titles, browser tab label and copyright — not the graphic logo (use Site logo above)."
                                error={errors.site_name}
                            >
                                <input
                                    type="text"
                                    value={data.site_name}
                                    onChange={(e) => setData('site_name', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/10"
                                />
                            </Field>

                            <Field
                                label="Site email"
                                description="Used in contact sections and support messaging."
                                error={errors.site_email}
                            >
                                <input
                                    type="email"
                                    value={data.site_email}
                                    onChange={(e) => setData('site_email', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/10"
                                />
                            </Field>

                            <Field
                                label="Contact phone"
                                description="Shown in footer “Get in touch” blocks."
                                error={errors.contact_phone}
                            >
                                <input
                                    type="text"
                                    value={data.contact_phone}
                                    onChange={(e) => setData('contact_phone', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/10"
                                />
                            </Field>

                            <Field
                                label="Footer text"
                                description="Tagline under the logo area in the footer across all pages."
                                error={errors.footer_text}
                            >
                                <textarea
                                    rows={3}
                                    value={data.footer_text}
                                    onChange={(e) => setData('footer_text', e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/10"
                                />
                            </Field>
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={processing || uploadingLogo || removingLogo}
                                className="inline-flex items-center justify-center rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {processing ? 'Saving…' : 'Save changes'}
                            </button>
                        </div>
                    </form>

                    <div className="space-y-4">
                        <div className="rounded-3xl border border-slate-800/60 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 text-white shadow-[0_18px_45px_rgba(15,23,42,0.75)]">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300/80">Header preview</p>
                            <div className="mt-4 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2">{headerBrandPreview()}</div>
                                <div className="hidden text-xs text-slate-300/90 sm:block">
                                    {data.site_email || 'support@example.com'}
                                </div>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-slate-900 shadow-sm">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">Footer preview</p>
                            <div className="mt-4 space-y-3 text-sm">
                                <div className="flex items-center">{footerBrandPreview()}</div>
                                <p className="text-slate-600">
                                    {data.footer_text || 'Your footer tagline will appear here across all pages.'}
                                </p>
                                <p className="text-slate-600">
                                    <span className="font-medium">Phone:</span> {data.contact_phone || '+ 44 7473 445957'}
                                </p>
                                <p className="text-xs text-slate-400">
                                    © {new Date().getFullYear()} {data.site_name || 'Your site name'} | All rights reserved.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {removeLogoOpen && (
                <div className="fixed inset-0 z-[100] flex animate-fade-in items-center justify-center p-4 sm:p-6">
                    <button
                        type="button"
                        className="absolute inset-0 bg-slate-950/55 backdrop-blur-sm transition-opacity hover:bg-slate-950/65"
                        aria-label="Close dialog"
                        onClick={() => setRemoveLogoOpen(false)}
                    />
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="remove-site-logo-title"
                        className="animate-slide-up relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_32px_80px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/5"
                    >
                        <div className="h-1 w-full bg-gradient-to-r from-vbox-red via-amber-400 to-vbox-red" aria-hidden />
                        <div className="relative px-6 pb-6 pt-7 sm:px-8 sm:pb-7 sm:pt-8">
                            <button
                                type="button"
                                onClick={() => setRemoveLogoOpen(false)}
                                className="absolute right-4 top-5 rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                                aria-label="Close"
                            >
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:gap-6">
                                <div
                                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-red-50 via-white to-amber-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-red-100"
                                    aria-hidden
                                >
                                    <svg className="h-8 w-8 text-vbox-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                                        />
                                    </svg>
                                </div>
                                <div className="min-w-0 flex-1 text-center sm:pt-1 sm:text-left">
                                    <h2 id="remove-site-logo-title" className="pr-8 text-xl font-bold tracking-tight text-slate-900 sm:text-[1.35rem]">
                                        Remove site logo?
                                    </h2>
                                </div>
                            </div>
                            <div className="mt-8 flex flex-col-reverse gap-3 sm:mt-10 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={() => setRemoveLogoOpen(false)}
                                    disabled={removingLogo}
                                    className="w-full rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    disabled={removingLogo}
                                    onClick={handleRemoveLogo}
                                    className="w-full rounded-xl bg-gradient-to-r from-vbox-red to-vbox-red-bright px-5 py-3 text-sm font-semibold text-white shadow-md shadow-red-500/25 transition hover:from-vbox-red-bright hover:to-vbox-red disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                >
                                    {removingLogo ? 'Removing…' : 'Remove logo'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

function Field({ label, description, error, children }) {
    return (
        <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
                <label className="block text-sm font-medium text-slate-800">{label}</label>
                {error && <span className="text-xs font-medium text-red-600">{error}</span>}
            </div>
            {children}
            {description && !error && <p className="text-xs text-slate-500">{description}</p>}
        </div>
    );
}
