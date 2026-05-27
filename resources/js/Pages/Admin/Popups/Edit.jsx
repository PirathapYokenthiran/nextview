import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

const types = [
    { value: 'announcement', label: 'Announcement' },
    { value: 'offer', label: 'Offer' },
    { value: 'news', label: 'News' },
    { value: 'notice', label: 'Notice' },
];

const pageOptions = [
    { value: 'welcome', label: 'Home' },
    { value: 'about-us', label: 'About Us' },
    { value: 'buy-now', label: 'Buy Now' },
    { value: 'channel-list', label: 'Channel List' },
    { value: 'services', label: 'Services' },
    { value: 'setup-guide', label: 'Setup Guide' },
    { value: 'contact', label: 'Contact' },
];

export default function PopupEdit({ popup, typeLabels }) {
    const isCreate = !popup;
    const { data, setData, post, put, processing, errors } = useForm({
        popup_type: popup?.popup_type ?? 'notice',
        title: popup?.title ?? '',
        message: popup?.message ?? '',
        button_link: popup?.button_link ?? '',
        button_text: popup?.button_text ?? '',
        image: popup?.image ?? '',
        position: popup?.position ?? 0,
        show_on_pages: popup?.show_on_pages ?? '',
        start_date: popup?.start_date ?? '',
        end_date: popup?.end_date ?? '',
        status: popup?.status ?? true,
    });
    const [uploadingImage, setUploadingImage] = useState(false);
    const [imagePreview, setImagePreview] = useState(popup?.image ?? '');

    const submit = (e) => {
        e.preventDefault();
        if (isCreate) {
            post('/admin/popups');
        } else {
            put(`/admin/popups/${popup.id}`);
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploadingImage(true);
        const formData = new FormData();
        formData.append('image', file);
        const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
        const token = csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
        fetch('/admin/upload-image', {
            method: 'POST',
            body: formData,
            headers: { 'X-XSRF-TOKEN': token, Accept: 'application/json' },
            credentials: 'include',
        })
            .then((res) => res.json())
            .then((json) => {
                if (json.path) {
                    setData('image', json.path);
                    setImagePreview(json.path);
                }
            })
            .finally(() => setUploadingImage(false));
        e.target.value = '';
    };

    return (
        <AdminLayout>
            <Head title={isCreate ? 'Add popup' : 'Edit popup'} />
            <div className="mx-auto max-w-3xl space-y-8">
                {/* Hero header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-10 shadow-[0_20px_50px_rgba(15,23,42,0.4)] md:px-8 md:py-12">
                    <div className="relative z-10 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-vbox-red to-amber-400 text-2xl shadow-lg ring-2 ring-white/10">
                                📢
                            </div>
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                                    {isCreate ? 'Create' : 'Edit'}
                                </p>
                                <h1 className="text-2xl font-bold text-white md:text-3xl">
                                    {isCreate ? 'Add popup / announcement' : 'Edit popup'}
                                </h1>
                                <p className="mt-1 text-sm text-slate-200/90">
                                    This will appear on the website when active and within the date range.
                                </p>
                            </div>
                        </div>
                        <Link
                            href="/admin/popups"
                            className="rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
                        >
                            ← Back to list
                        </Link>
                    </div>
                    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-64 bg-vbox-red/20 blur-3xl -translate-x-10" />
                </div>

                <form onSubmit={submit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_24px_rgba(15,23,42,0.06)] md:p-8">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-800">Type</label>
                            <select
                                value={data.popup_type}
                                onChange={(e) => setData('popup_type', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            >
                                {types.map((t) => (
                                    <option key={t.value} value={t.value}>{t.label}</option>
                                ))}
                            </select>
                            {errors.popup_type && <p className="mt-1 text-sm text-red-600">{errors.popup_type}</p>}
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-800">Position (lower = first)</label>
                            <input
                                type="number"
                                min={0}
                                value={data.position}
                                onChange={(e) => setData('position', e.target.value ? parseInt(e.target.value, 10) : 0)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            />
                            {errors.position && <p className="mt-1 text-sm text-red-600">{errors.position}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-800">Title *</label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            placeholder="e.g. Special offer this week"
                        />
                        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-800">Message (optional)</label>
                        <textarea
                            rows={4}
                            value={data.message}
                            onChange={(e) => setData('message', e.target.value)}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            placeholder="Body text or short message"
                        />
                        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-800">Button link (optional)</label>
                            <input
                                type="text"
                                value={data.button_link}
                                onChange={(e) => setData('button_link', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                                placeholder="https://..."
                            />
                            {errors.button_link && <p className="mt-1 text-sm text-red-600">{errors.button_link}</p>}
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-800">Button text (optional)</label>
                            <input
                                type="text"
                                value={data.button_text}
                                onChange={(e) => setData('button_text', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                                placeholder="Learn more"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-800">Image (optional)</label>
                        <div className="flex flex-wrap items-center gap-3">
                            <input
                                type="text"
                                value={data.image}
                                onChange={(e) => {
                                    setData('image', e.target.value);
                                    setImagePreview(e.target.value);
                                }}
                                className="flex-1 min-w-[200px] rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                                placeholder="/images/promo.jpg"
                            />
                            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="sr-only"
                                    onChange={handleImageUpload}
                                    disabled={uploadingImage}
                                />
                                {uploadingImage ? 'Uploading…' : 'Upload image'}
                            </label>
                            {imagePreview && (
                                <img
                                    src={imagePreview}
                                    alt="Popup visual"
                                    className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                            )}
                        </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-800">Start date (optional)</label>
                            <input
                                type="date"
                                value={data.start_date}
                                onChange={(e) => setData('start_date', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            />
                            {errors.start_date && <p className="mt-1 text-sm text-red-600">{errors.start_date}</p>}
                        </div>
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-800">End date (optional)</label>
                            <input
                                type="date"
                                value={data.end_date}
                                onChange={(e) => setData('end_date', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                            />
                            {errors.end_date && <p className="mt-1 text-sm text-red-600">{errors.end_date}</p>}
                        </div>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-800">Show on pages (optional)</label>
                        <div className="rounded-xl border border-slate-200 bg-slate-50/60 px-3 py-2.5">
                            <div className="grid grid-cols-2 gap-2 text-sm text-slate-700">
                                {pageOptions.map((opt) => {
                                    const selected = (data.show_on_pages || '')
                                        .split(',')
                                        .map((s) => s.trim())
                                        .filter(Boolean);
                                    const checked = selected.includes(opt.value);
                                    return (
                                        <label key={opt.value} className="inline-flex items-center gap-2">
                                            <input
                                                type="checkbox"
                                                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                                                checked={checked}
                                                onChange={(e) => {
                                                    let next = new Set(selected);
                                                    if (e.target.checked) {
                                                        next.add(opt.value);
                                                    } else {
                                                        next.delete(opt.value);
                                                    }
                                                    setData('show_on_pages', Array.from(next).join(','));
                                                }}
                                            />
                                            <span>{opt.label}</span>
                                        </label>
                                    );
                                })}
                            </div>
                            <p className="mt-2 text-xs text-slate-500">
                                Leave all unchecked to show on every page.
                            </p>
                        </div>
                        {errors.show_on_pages && <p className="mt-1 text-sm text-red-600">{errors.show_on_pages}</p>}
                    </div>

                    <div className="flex items-center gap-3">
                        <input
                            type="checkbox"
                            id="is_active"
                            checked={data.status}
                            onChange={(e) => setData('status', e.target.checked)}
                            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        />
                        <label htmlFor="is_active" className="text-sm font-medium text-slate-800">Active (show on website)</label>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-6">
                        <Link
                            href="/admin/popups"
                            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-xl bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-700 disabled:opacity-60"
                        >
                            {processing ? 'Saving…' : (isCreate ? 'Create popup' : 'Update popup')}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
