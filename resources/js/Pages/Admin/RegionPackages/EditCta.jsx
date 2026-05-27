import AdminLayout from '@/Layouts/AdminLayout';
import { Field, ImageField, PackageDetailsHeader, SectionBlock, inputClass } from '@/Pages/Admin/RegionPackages/formUtils';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function EditCta({ cta }) {
    const flash = usePage().props.flash;
    const { data, setData, put, processing, errors } = useForm({
        label: cta.label ?? '',
        title: cta.title ?? '',
        subtitle: cta.subtitle ?? '',
        pricePrefix: cta.pricePrefix ?? '',
        priceSuffix: cta.priceSuffix ?? '',
        priceNote: cta.priceNote ?? '',
        primaryCtaText: cta.primaryCtaText ?? '',
        primaryCtaUrl: cta.primaryCtaUrl ?? '',
        secondaryCtaText: cta.secondaryCtaText ?? '',
        secondaryCtaUrl: cta.secondaryCtaUrl ?? '',
        backgroundImage: cta.backgroundImage ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        put('/admin/region-packages/cta');
    };

    return (
        <AdminLayout>
            <Head title="Edit CTA — Package Details" />
            <div className="mx-auto max-w-4xl space-y-6">
                <PackageDetailsHeader
                    title="CTA — Test Service Banner"
                    subtitle="Shown on every region package page (EU, UK, Australia, etc.)"
                />

                {flash?.success ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                        {flash.success}
                    </div>
                ) : null}

                <form onSubmit={submit} className="space-y-6">
                    <SectionBlock
                        title="Start now — Test Service Banner"
                        subtitle="Dark banner with heading, test price and Test Now / Call buttons"
                    >
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Label" hint="Small text above title">
                                <input value={data.label} onChange={(e) => setData('label', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Title">
                                <input value={data.title} onChange={(e) => setData('title', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Subtitle" className="sm:col-span-2">
                                <textarea value={data.subtitle} onChange={(e) => setData('subtitle', e.target.value)} rows={2} className={inputClass} />
                            </Field>
                            <Field label="Price prefix" hint="e.g. free">
                                <input value={data.pricePrefix} onChange={(e) => setData('pricePrefix', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Price suffix" hint="e.g. / 1 Day">
                                <input value={data.priceSuffix} onChange={(e) => setData('priceSuffix', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Price note">
                                <input value={data.priceNote} onChange={(e) => setData('priceNote', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Primary CTA text">
                                <input value={data.primaryCtaText} onChange={(e) => setData('primaryCtaText', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Primary CTA URL">
                                <input value={data.primaryCtaUrl} onChange={(e) => setData('primaryCtaUrl', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Secondary CTA text">
                                <input value={data.secondaryCtaText} onChange={(e) => setData('secondaryCtaText', e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Secondary CTA URL" hint="Phone link e.g. tel:+44...">
                                <input value={data.secondaryCtaUrl} onChange={(e) => setData('secondaryCtaUrl', e.target.value)} className={inputClass} />
                            </Field>
                            <ImageField label="Background image" value={data.backgroundImage} onChange={(v) => setData('backgroundImage', v)} />
                        </div>
                    </SectionBlock>

                    {Object.keys(errors).length > 0 ? (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            Please fix the highlighted errors and try again.
                        </div>
                    ) : null}

                    <div className="flex justify-end gap-3">
                        <Link href="/admin/region-packages" className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-xl bg-emerald-600 px-8 py-3 text-sm font-bold text-white hover:bg-emerald-500 disabled:opacity-60"
                        >
                            {processing ? 'Saving…' : 'Save CTA'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
