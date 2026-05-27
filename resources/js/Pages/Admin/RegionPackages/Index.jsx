import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

const regionIcons = {
    europe: '🇪🇺',
    'united-kingdom': '🇬🇧',
    australia: '🇦🇺',
    switzerland: '🇨🇭',
    'other-countries': '🌍',
};

function RegionPackageCard({ pkg }) {
    const icon = regionIcons[pkg.regionSlug] ?? '📦';

    return (
        <div className="flex h-full flex-col rounded-2xl border-2 border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md">
            <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-2xl shadow-inner">
                    {icon}
                </span>
                <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">
                        {pkg.coverageTitle ?? pkg.regionSlug}
                    </p>
                    <h3 className="mt-1 font-bold text-slate-900">{pkg.title}</h3>
                    <p className="mt-1 text-xs text-slate-500">{pkg.publicUrl}</p>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-sm font-bold text-emerald-700">
                    {pkg.currencySymbol}
                </span>
            </div>
            <Link
                href={`/admin/region-packages/${pkg.regionSlug}/edit`}
                className="mt-5 flex w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-500"
            >
                Edit products & prices
            </Link>
        </div>
    );
}

function SharedSectionCard({ number, title, description, preview, editHref, editLabel }) {
    return (
        <div className="rounded-2xl border-2 border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Section {number}</p>
                    <h2 className="mt-1 text-xl font-bold text-slate-900">{title}</h2>
                    <p className="mt-2 text-sm text-slate-600">{description}</p>
                    {preview ? (
                        <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-700">
                            {preview}
                        </div>
                    ) : null}
                </div>
                <Link
                    href={editHref}
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-500"
                >
                    {editLabel}
                </Link>
            </div>
        </div>
    );
}

export default function RegionPackagesIndex({ regionPackages = [], sharedCta = {}, sharedFaq = {} }) {
    const faqCount = sharedFaq.items?.length ?? 0;

    return (
        <AdminLayout>
            <Head title="Package Details" />
            <div className="space-y-10">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-6 py-10 md:px-8 md:py-12">
                    <div className="relative z-10 max-w-3xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Package Details</p>
                        <h1 className="mt-1 text-2xl font-bold text-white md:text-3xl">Manage package page content</h1>
                        <p className="mt-3 text-sm leading-relaxed text-slate-200/90">
                            Three sections: country products, shared CTA banner, and shared FAQ — shown on every package page (EU, UK, Australia, etc.).
                        </p>
                    </div>
                </div>

                <section className="space-y-4">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Section 1</p>
                        <h2 className="text-lg font-bold text-slate-900">Region package pages</h2>
                        <p className="mt-1 text-sm text-slate-500">Each country has its own title, currency and product prices.</p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {regionPackages.map((pkg) => (
                            <RegionPackageCard key={pkg.id} pkg={pkg} />
                        ))}
                    </div>
                    {regionPackages.length === 0 ? (
                        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white px-6 py-12 text-center text-sm text-slate-500">
                            No region package pages found.
                        </div>
                    ) : null}
                </section>

                <section className="space-y-4">
                    <SharedSectionCard
                        number={2}
                        title="CTA"
                        description="Test service banner — &quot;Start now. Don&apos;t hesitate to test our service&quot;. Same on all package pages."
                        preview={sharedCta.title || "Start now. Don't hesitate to test our service"}
                        editHref="/admin/region-packages/cta/edit"
                        editLabel="Edit CTA"
                    />
                </section>

                <section className="space-y-4">
                    <SharedSectionCard
                        number={3}
                        title="FAQ"
                        description="Questions and answers accordion with side image. Same on all package pages."
                        preview={`${sharedFaq.title || 'Find what you want to know'} · ${faqCount} question${faqCount === 1 ? '' : 's'}`}
                        editHref="/admin/region-packages/faq/edit"
                        editLabel="Edit FAQ"
                    />
                </section>
            </div>
        </AdminLayout>
    );
}

export { RegionPackageCard, regionIcons };
