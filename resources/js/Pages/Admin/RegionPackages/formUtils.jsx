import { Link } from '@inertiajs/react';
import { useState } from 'react';

export const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20';

export function uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);
    const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
    const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
    return fetch('/admin/upload-image', {
        method: 'POST',
        body: formData,
        headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
        credentials: 'include',
    }).then((res) => res.json());
}

export function Field({ label, children, className = '', hint = '' }) {
    return (
        <div className={className}>
            <label className="mb-1.5 block text-sm font-medium text-slate-800">{label}</label>
            {children}
            {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
        </div>
    );
}

export function ImageField({ label, value, onChange, hint = '', hasError = false }) {
    const [uploading, setUploading] = useState(false);
    const errorClass = hasError
        ? 'border-red-300 bg-red-50/50 focus:border-red-500 focus:ring-red-500/20'
        : '';

    const handleUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        uploadImage(file)
            .then((json) => {
                if (json.path) onChange(json.path);
            })
            .finally(() => setUploading(false));
        e.target.value = '';
    };

    return (
        <Field label={label} hint={hint}>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <input type="text" value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={`${inputClass} ${errorClass}`} />
                <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                    {uploading ? 'Uploading…' : 'Upload'}
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={handleUpload} disabled={uploading} />
                </label>
            </div>
            {value ? (
                <img src={value} alt="" className="mt-2 h-20 w-auto rounded-lg border border-slate-200 bg-white object-contain p-1" />
            ) : null}
        </Field>
    );
}

export function ReorderButtons({ onUp, onDown, disableUp, disableDown }) {
    return (
        <div className="flex gap-1">
            <button type="button" onClick={onUp} disabled={disableUp} className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:opacity-40">
                ↑
            </button>
            <button type="button" onClick={onDown} disabled={disableDown} className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 disabled:opacity-40">
                ↓
            </button>
        </div>
    );
}

export function SectionBlock({ title, subtitle, children }) {
    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-4">
                <h2 className="text-lg font-bold text-slate-900">{title}</h2>
                {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
            </div>
            <div className="p-6">{children}</div>
        </section>
    );
}

export function PackageDetailsHeader({ title, subtitle, backHref = '/admin/region-packages', backLabel = '← Back to Package Details' }) {
    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-8 shadow-[0_20px_50px_rgba(15,23,42,0.4)] md:px-8 md:py-10">
            <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Package Details</p>
                    <h1 className="mt-1 text-xl font-bold text-white md:text-2xl">{title}</h1>
                    {subtitle ? <p className="mt-2 text-sm text-slate-200/90">{subtitle}</p> : null}
                </div>
                <Link
                    href={backHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                >
                    {backLabel}
                </Link>
            </div>
        </div>
    );
}
