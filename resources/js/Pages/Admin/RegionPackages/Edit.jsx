import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';

const emptyProduct = {
    title: '',
    description: '',
    image: '',
    referralBanner: 'Referral 2 Months Free',
    feature1: 'FHD & SD Channels',
    feature2: '4K/HD Quality Movies',
    priceDisplay: '',
    inStock: false,
    isFeatured: false,
    buyUrl: '/contact',
};

function normalizeTabsFeatured(tabs = []) {
    return tabs.map((tab) => {
        let featuredUsed = false;

        const products = (tab.products ?? []).map((product) => {
            if (product.isFeatured && !featuredUsed) {
                featuredUsed = true;
                return { ...product, isFeatured: true };
            }

            return { ...product, isFeatured: false };
        });

        return { ...tab, products };
    });
}

const PRODUCT_REQUIRED_FIELDS = [
    { key: 'title', label: 'Title' },
    { key: 'priceDisplay', label: 'Price display' },
    { key: 'description', label: 'Description' },
    { key: 'image', label: 'Product image' },
    { key: 'referralBanner', label: 'Referral banner' },
    { key: 'feature1', label: 'Feature 1' },
    { key: 'feature2', label: 'Feature 2' },
    { key: 'buyUrl', label: 'Buy URL' },
];

function getProductValidationIssues(tabs = []) {
    const issues = [];

    tabs.forEach((tab) => {
        (tab.products ?? []).forEach((product, productIndex) => {
            PRODUCT_REQUIRED_FIELDS.forEach(({ key, label }) => {
                if (!String(product[key] ?? '').trim()) {
                    issues.push({
                        tabKey: tab.key,
                        tabLabel: tab.label ?? tab.key,
                        productIndex,
                        field: key,
                        fieldLabel: label,
                        productLabel: String(product.title ?? '').trim() || `Product ${productIndex + 1}`,
                    });
                }
            });
        });
    });

    return issues;
}

function fieldErrorClass(hasError) {
    return hasError
        ? 'border-red-300 bg-red-50/50 focus:border-red-500 focus:ring-red-500/20'
        : '';
}

function uploadImage(file) {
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

function Field({ label, children, className = '', hint = '' }) {
    return (
        <div className={className}>
            <label className="mb-1.5 block text-sm font-medium text-slate-800">{label}</label>
            {children}
            {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
        </div>
    );
}

const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20';

function ImageField({ label, value, onChange, hint = '' }) {
    const [uploading, setUploading] = useState(false);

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
                <input type="text" value={value ?? ''} onChange={(e) => onChange(e.target.value)} className={inputClass} />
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

function ReorderButtons({ onUp, onDown, disableUp, disableDown }) {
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

function SectionBlock({ id, index, title, subtitle, sectionId, children }) {
    return (
        <section id={id} className="scroll-mt-24 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
                    {index}
                </span>
                <div>
                    <h2 className="font-semibold text-slate-800">{title}</h2>
                    {subtitle ? <p className="mt-0.5 text-sm text-slate-600">{subtitle}</p> : null}
                    <p className="font-mono text-xs text-slate-500">{sectionId}</p>
                </div>
            </div>
            <div className="p-6">{children}</div>
        </section>
    );
}

const SECTION_JUMPS = [
    { id: 'section-package-header', label: 'Page title' },
    { id: 'section-package-products', label: 'Products' },
];

export default function RegionPackageEdit({ regionPackage }) {
    const flash = usePage().props.flash;
    const { data, setData, put, processing, errors, transform } = useForm({
        label: regionPackage.label ?? '',
        title: regionPackage.title ?? '',
        currencySymbol: regionPackage.currencySymbol ?? '€',
        tabs: normalizeTabsFeatured(regionPackage.tabs ?? []),
    });
    const [activeTabKey, setActiveTabKey] = useState(data.tabs[0]?.key ?? 'vbox');
    const [validationIssues, setValidationIssues] = useState([]);

    const activeTabIndex = data.tabs.findIndex((tab) => tab.key === activeTabKey);
    const activeTab = activeTabIndex >= 0 ? data.tabs[activeTabIndex] : null;

    const isFieldInvalid = (productIndex, field) =>
        validationIssues.some(
            (issue) => issue.tabKey === activeTabKey && issue.productIndex === productIndex && issue.field === field,
        );

    const productCounts = useMemo(() => {
        const counts = {};
        data.tabs.forEach((tab) => {
            counts[tab.key] = tab.products?.length ?? 0;
        });
        return counts;
    }, [data.tabs]);

    const updateTabLabel = (value) => {
        const tabs = [...data.tabs];
        tabs[activeTabIndex] = { ...tabs[activeTabIndex], label: value };
        setData('tabs', tabs);
    };

    const updateProduct = (productIndex, field, value) => {
        const tabs = [...data.tabs];
        const products = [...(tabs[activeTabIndex].products ?? [])];
        products[productIndex] = { ...products[productIndex], [field]: value };
        tabs[activeTabIndex] = { ...tabs[activeTabIndex], products };
        setData('tabs', tabs);
        setValidationIssues((prev) =>
            prev.filter(
                (issue) =>
                    !(issue.tabKey === activeTabKey && issue.productIndex === productIndex && issue.field === field),
            ),
        );
    };

    const setFeaturedProduct = (productIndex) => {
        const tabs = [...data.tabs];
        const products = (tabs[activeTabIndex].products ?? []).map((product, index) => ({
            ...product,
            isFeatured: index === productIndex,
        }));
        tabs[activeTabIndex] = { ...tabs[activeTabIndex], products };
        setData('tabs', tabs);
    };

    const moveProduct = (productIndex, direction) => {
        const tabs = [...data.tabs];
        const products = [...(tabs[activeTabIndex].products ?? [])];
        const target = productIndex + direction;
        if (target < 0 || target >= products.length) return;
        [products[productIndex], products[target]] = [products[target], products[productIndex]];
        tabs[activeTabIndex] = { ...tabs[activeTabIndex], products };
        setData('tabs', tabs);
    };

    const addProduct = () => {
        const tabs = [...data.tabs];
        const products = [...(tabs[activeTabIndex].products ?? []), { ...emptyProduct }];
        tabs[activeTabIndex] = { ...tabs[activeTabIndex], products };
        setData('tabs', tabs);
    };

    const removeProduct = (productIndex) => {
        const tabs = [...data.tabs];
        const products = (tabs[activeTabIndex].products ?? []).filter((_, i) => i !== productIndex);
        tabs[activeTabIndex] = { ...tabs[activeTabIndex], products };
        setData('tabs', tabs);
    };

    const firstTabKey = data.tabs[0]?.key ?? 'vbox';

    useEffect(() => {
        if (flash?.success) {
            setActiveTabKey(firstTabKey);
        }
    }, [flash?.success, firstTabKey]);

    transform((formData) => ({
        ...formData,
        tabs: normalizeTabsFeatured(formData.tabs),
    }));

    const submit = (e) => {
        e.preventDefault();

        const issues = getProductValidationIssues(data.tabs);
        if (issues.length > 0) {
            setValidationIssues(issues);
            setActiveTabKey(issues[0].tabKey);
            return;
        }

        setValidationIssues([]);
        setActiveTabKey(firstTabKey);
        put(`/admin/region-packages/${regionPackage.regionSlug}`, {
            onSuccess: () => setActiveTabKey(firstTabKey),
        });
    };

    return (
        <AdminLayout>
            <Head title={`Edit ${regionPackage.title}`} />
            <div className="mx-auto max-w-6xl space-y-8">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-8 shadow-[0_20px_50px_rgba(15,23,42,0.4)] md:px-8 md:py-10">
                    <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-vbox-red to-amber-400 text-white shadow-lg ring-2 ring-white/10">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                            </div>
                            <div>
                                <nav className="mb-1 text-xs text-slate-300">
                                    <Link href="/admin/region-packages" className="hover:text-white">Package Details</Link>
                                    <span className="mx-1 opacity-60">/</span>
                                    <span className="text-emerald-200">{regionPackage.coverageTitle}</span>
                                </nav>
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Region package page</p>
                                <h1 className="text-xl font-bold text-white md:text-2xl">{regionPackage.title}</h1>
                            </div>
                        </div>
                        <Link
                            href="/admin/region-packages"
                            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                        >
                            ← Back to Package Details
                        </Link>
                    </div>
                </div>

                {flash?.success ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                        {flash.success}
                    </div>
                ) : null}

                <div className="rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm md:px-5">
                    <p className="text-sm text-slate-600">
                        <span className="font-medium text-slate-800">Edit this country&apos;s title and products only.</span>
                        {' '}CTA and FAQ are shared —
                        {' '}<Link href="/admin/region-packages/cta/edit" className="font-semibold text-emerald-600 hover:text-emerald-700">Edit CTA</Link>
                        {' '}·{' '}
                        <Link href="/admin/region-packages/faq/edit" className="font-semibold text-emerald-600 hover:text-emerald-700">Edit FAQ</Link>
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {SECTION_JUMPS.map((item) => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-emerald-100 hover:text-emerald-800"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <SectionBlock
                        id="section-package-header"
                        index={1}
                        title="Package Details — Header"
                        sectionId="package_header"
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Section label" hint="Small red text above title">
                                <input value={data.label} onChange={(e) => setData('label', e.target.value)} className={inputClass} placeholder="PACKAGE DETAILS" />
                            </Field>
                            <Field label="Page title" hint="Main heading e.g. Our Affordable UK Package">
                                <input value={data.title} onChange={(e) => setData('title', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Currency symbol" hint="Reference when editing prices">
                                <input value={data.currencySymbol} onChange={(e) => setData('currencySymbol', e.target.value)} className={inputClass} placeholder="£" />
                            </Field>
                        </div>
                    </SectionBlock>

                    <SectionBlock
                        id="section-package-products"
                        index={2}
                        title="Package Details — Tabs & Products"
                        sectionId="package_products"
                    >
                        <div className="flex flex-wrap gap-2">
                            {data.tabs.map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    onClick={() => setActiveTabKey(tab.key)}
                                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                        tab.key === activeTabKey ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    }`}
                                >
                                    {tab.label}
                                    <span className="ml-1.5 opacity-75">({productCounts[tab.key] ?? 0})</span>
                                </button>
                            ))}
                        </div>

                        {activeTab ? (
                            <div className="mt-6 space-y-6">
                                <Field label="Tab label">
                                    <input value={activeTab.label ?? ''} onChange={(e) => updateTabLabel(e.target.value)} className={inputClass} />
                                </Field>

                                <p className="rounded-xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
                                    Every product in all 3 tabs must have all fields filled before you can save. Pick <strong>one featured product</strong> per tab for the black border on the live site.
                                </p>

                                {(activeTab.products ?? []).length === 0 ? (
                                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
                                        No products in this tab yet. Add products below.
                                    </div>
                                ) : null}

                                {(activeTab.products ?? []).map((product, productIndex) => (
                                    <div
                                        key={`${activeTab.key}-${productIndex}`}
                                        className={`rounded-xl border p-4 ${
                                            validationIssues.some(
                                                (issue) => issue.tabKey === activeTabKey && issue.productIndex === productIndex,
                                            )
                                                ? 'border-red-300 bg-red-50/40'
                                                : 'border-slate-200 bg-slate-50/60'
                                        }`}
                                    >
                                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                            <h3 className="font-semibold text-slate-900">
                                                Product {productIndex + 1}
                                                {product.title ? `: ${product.title}` : ''}
                                            </h3>
                                            <div className="flex items-center gap-2">
                                                <ReorderButtons
                                                    onUp={() => moveProduct(productIndex, -1)}
                                                    onDown={() => moveProduct(productIndex, 1)}
                                                    disableUp={productIndex === 0}
                                                    disableDown={productIndex === (activeTab.products?.length ?? 0) - 1}
                                                />
                                                <button type="button" onClick={() => removeProduct(productIndex)} className="text-sm font-medium text-red-600 hover:text-red-700">
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <Field label="Title *">
                                                <input
                                                    value={product.title ?? ''}
                                                    onChange={(e) => updateProduct(productIndex, 'title', e.target.value)}
                                                    className={`${inputClass} ${fieldErrorClass(isFieldInvalid(productIndex, 'title'))}`}
                                                />
                                            </Field>
                                            <Field label="Price display *" hint="Shown on card e.g. £99">
                                                <input
                                                    value={product.priceDisplay ?? ''}
                                                    onChange={(e) => updateProduct(productIndex, 'priceDisplay', e.target.value)}
                                                    className={`${inputClass} ${fieldErrorClass(isFieldInvalid(productIndex, 'priceDisplay'))}`}
                                                />
                                            </Field>
                                            <Field label="Description *" className="sm:col-span-2">
                                                <textarea
                                                    value={product.description ?? ''}
                                                    onChange={(e) => updateProduct(productIndex, 'description', e.target.value)}
                                                    rows={2}
                                                    className={`${inputClass} ${fieldErrorClass(isFieldInvalid(productIndex, 'description'))}`}
                                                />
                                            </Field>
                                            <div className={isFieldInvalid(productIndex, 'image') ? 'rounded-xl ring-2 ring-red-300' : ''}>
                                                <ImageField label="Product image *" value={product.image ?? ''} onChange={(v) => updateProduct(productIndex, 'image', v)} />
                                            </div>
                                            <Field label="Referral banner *" hint="Red bar at top of card">
                                                <input
                                                    value={product.referralBanner ?? ''}
                                                    onChange={(e) => updateProduct(productIndex, 'referralBanner', e.target.value)}
                                                    className={`${inputClass} ${fieldErrorClass(isFieldInvalid(productIndex, 'referralBanner'))}`}
                                                />
                                            </Field>
                                            <Field label="Feature 1 *">
                                                <input
                                                    value={product.feature1 ?? ''}
                                                    onChange={(e) => updateProduct(productIndex, 'feature1', e.target.value)}
                                                    className={`${inputClass} ${fieldErrorClass(isFieldInvalid(productIndex, 'feature1'))}`}
                                                />
                                            </Field>
                                            <Field label="Feature 2 *">
                                                <input
                                                    value={product.feature2 ?? ''}
                                                    onChange={(e) => updateProduct(productIndex, 'feature2', e.target.value)}
                                                    className={`${inputClass} ${fieldErrorClass(isFieldInvalid(productIndex, 'feature2'))}`}
                                                />
                                            </Field>
                                            <Field label="Buy URL *">
                                                <input
                                                    value={product.buyUrl ?? ''}
                                                    onChange={(e) => updateProduct(productIndex, 'buyUrl', e.target.value)}
                                                    className={`${inputClass} ${fieldErrorClass(isFieldInvalid(productIndex, 'buyUrl'))}`}
                                                />
                                            </Field>
                                            <label className="flex items-center gap-2 text-sm text-slate-700 sm:col-span-2">
                                                <input
                                                    type="radio"
                                                    name={`featured-${activeTabKey}`}
                                                    checked={!!product.isFeatured}
                                                    onChange={() => setFeaturedProduct(productIndex)}
                                                />
                                                Featured card (black border on site)
                                            </label>
                                            <label className="flex items-center gap-2 text-sm text-slate-700">
                                                <input type="checkbox" checked={!!product.inStock} onChange={(e) => updateProduct(productIndex, 'inStock', e.target.checked)} />
                                                In stock
                                            </label>
                                        </div>
                                    </div>
                                ))}

                                <button type="button" onClick={addProduct} className="rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">
                                    + Add product to {activeTab.label}
                                </button>
                            </div>
                        ) : null}
                    </SectionBlock>

                    {validationIssues.length > 0 ? (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            <p className="font-semibold">Fill all product fields before saving.</p>
                            <ul className="mt-2 list-disc space-y-1 pl-5">
                                {validationIssues.slice(0, 8).map((issue) => (
                                    <li key={`${issue.tabKey}-${issue.productIndex}-${issue.field}`}>
                                        {issue.tabLabel} → {issue.productLabel}: missing {issue.fieldLabel}
                                    </li>
                                ))}
                                {validationIssues.length > 8 ? (
                                    <li>…and {validationIssues.length - 8} more missing fields</li>
                                ) : null}
                            </ul>
                        </div>
                    ) : null}

                    {Object.keys(errors).length > 0 ? (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            Please fix the highlighted errors and try again.
                        </div>
                    ) : null}

                    <div className="sticky bottom-4 z-10 flex justify-end pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-xl bg-emerald-600 px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-emerald-500 disabled:opacity-60"
                        >
                            {processing ? 'Saving…' : 'Save changes'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
