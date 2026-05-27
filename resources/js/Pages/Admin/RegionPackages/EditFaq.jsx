import AdminLayout from '@/Layouts/AdminLayout';
import { Field, ImageField, PackageDetailsHeader, ReorderButtons, SectionBlock, inputClass } from '@/Pages/Admin/RegionPackages/formUtils';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

const HEADER_REQUIRED_FIELDS = [
    { key: 'label', label: 'Label' },
    { key: 'title', label: 'Title' },
    { key: 'image', label: 'Side image' },
];

const ITEM_REQUIRED_FIELDS = [
    { key: 'q', label: 'Question' },
    { key: 'a', label: 'Answer' },
];

function fieldErrorClass(hasError) {
    return hasError
        ? 'border-red-300 bg-red-50/50 focus:border-red-500 focus:ring-red-500/20'
        : '';
}

function getFaqValidationIssues(data) {
    const issues = [];

    HEADER_REQUIRED_FIELDS.forEach(({ key, label }) => {
        if (!String(data[key] ?? '').trim()) {
            issues.push({ scope: 'header', field: key, fieldLabel: label });
        }
    });

    if (!Array.isArray(data.items) || data.items.length === 0) {
        issues.push({ scope: 'items', field: 'items', fieldLabel: 'At least one FAQ item' });
        return issues;
    }

    data.items.forEach((item, index) => {
        ITEM_REQUIRED_FIELDS.forEach(({ key, label }) => {
            if (!String(item?.[key] ?? '').trim()) {
                issues.push({
                    scope: 'item',
                    index,
                    field: key,
                    fieldLabel: label,
                    itemLabel: `FAQ ${index + 1}`,
                });
            }
        });
    });

    return issues;
}

export default function EditFaq({ faq }) {
    const flash = usePage().props.flash;
    const { data, setData, put, processing, errors } = useForm({
        label: faq.label ?? '',
        title: faq.title ?? '',
        image: faq.image ?? '',
        items: faq.items ?? [],
    });
    const [validationIssues, setValidationIssues] = useState([]);

    const isHeaderInvalid = (field) =>
        validationIssues.some((issue) => issue.scope === 'header' && issue.field === field);

    const isItemInvalid = (index, field) =>
        validationIssues.some((issue) => issue.scope === 'item' && issue.index === index && issue.field === field);

    const hasItemsError = validationIssues.some((issue) => issue.scope === 'items');

    const updateItem = (index, field, value) => {
        const items = [...data.items];
        items[index] = { ...items[index], [field]: value };
        setData('items', items);
        setValidationIssues((prev) =>
            prev.filter((issue) => !(issue.scope === 'item' && issue.index === index && issue.field === field)),
        );
    };

    const updateHeader = (field, value) => {
        setData(field, value);
        setValidationIssues((prev) => prev.filter((issue) => !(issue.scope === 'header' && issue.field === field)));
    };

    const moveItem = (index, direction) => {
        const items = [...data.items];
        const target = index + direction;
        if (target < 0 || target >= items.length) return;
        [items[index], items[target]] = [items[target], items[index]];
        setData('items', items);
    };

    const addItem = () => {
        setData('items', [...data.items, { q: '', a: '' }]);
        setValidationIssues((prev) => prev.filter((issue) => issue.scope !== 'items'));
    };

    const removeItem = (index) => {
        setData('items', data.items.filter((_, i) => i !== index));
        setValidationIssues((prev) =>
            prev
                .filter((issue) => !(issue.scope === 'item' && issue.index === index))
                .map((issue) =>
                    issue.scope === 'item' && issue.index > index
                        ? { ...issue, index: issue.index - 1, itemLabel: `FAQ ${issue.index}` }
                        : issue,
                ),
        );
    };

    const submit = (e) => {
        e.preventDefault();

        const issues = getFaqValidationIssues(data);
        if (issues.length > 0) {
            setValidationIssues(issues);
            return;
        }

        setValidationIssues([]);
        put('/admin/region-packages/faq');
    };

    return (
        <AdminLayout>
            <Head title="Edit FAQ — Package Details" />
            <div className="mx-auto max-w-4xl space-y-6">
                <PackageDetailsHeader
                    title="FAQ"
                    subtitle="Shown on every region package page (EU, UK, Australia, etc.)"
                />

                {flash?.success ? (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                        {flash.success}
                    </div>
                ) : null}

                <form onSubmit={submit} className="space-y-6">
                    <SectionBlock title="FAQ header" subtitle="Title, label and side image — all required">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Label *" hint="Small red text above title">
                                <input
                                    value={data.label}
                                    onChange={(e) => updateHeader('label', e.target.value)}
                                    className={`${inputClass} ${fieldErrorClass(isHeaderInvalid('label'))}`}
                                />
                            </Field>
                            <Field label="Title *">
                                <input
                                    value={data.title}
                                    onChange={(e) => updateHeader('title', e.target.value)}
                                    className={`${inputClass} ${fieldErrorClass(isHeaderInvalid('title'))}`}
                                />
                            </Field>
                            <ImageField
                                label="Side image *"
                                value={data.image}
                                onChange={(v) => updateHeader('image', v)}
                                hasError={isHeaderInvalid('image')}
                            />
                        </div>
                    </SectionBlock>

                    <SectionBlock title="FAQ questions" subtitle="Each question and answer is required">
                        <div className="space-y-4">
                            {data.items.map((item, index) => (
                                <div
                                    key={index}
                                    className={`rounded-xl border p-4 ${
                                        validationIssues.some((issue) => issue.scope === 'item' && issue.index === index)
                                            ? 'border-red-300 bg-red-50/30'
                                            : 'border-slate-200'
                                    }`}
                                >
                                    <div className="mb-3 flex items-center justify-between gap-3">
                                        <h3 className="font-semibold text-slate-900">FAQ {index + 1}</h3>
                                        <div className="flex items-center gap-2">
                                            <ReorderButtons
                                                onUp={() => moveItem(index, -1)}
                                                onDown={() => moveItem(index, 1)}
                                                disableUp={index === 0}
                                                disableDown={index === data.items.length - 1}
                                            />
                                            <button type="button" onClick={() => removeItem(index)} className="text-sm text-red-600">
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                    <div className="grid gap-4">
                                        <Field label="Question *">
                                            <input
                                                value={item.q ?? ''}
                                                onChange={(e) => updateItem(index, 'q', e.target.value)}
                                                className={`${inputClass} ${fieldErrorClass(isItemInvalid(index, 'q'))}`}
                                            />
                                        </Field>
                                        <Field label="Answer *">
                                            <textarea
                                                value={item.a ?? ''}
                                                onChange={(e) => updateItem(index, 'a', e.target.value)}
                                                rows={3}
                                                className={`${inputClass} ${fieldErrorClass(isItemInvalid(index, 'a'))}`}
                                            />
                                        </Field>
                                    </div>
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={addItem}
                                className={`rounded-xl border border-dashed px-4 py-3 text-sm font-medium hover:bg-slate-50 ${
                                    hasItemsError ? 'border-red-300 bg-red-50/40 text-red-700' : 'border-slate-300 text-slate-700'
                                }`}
                            >
                                + Add FAQ item
                            </button>
                        </div>
                    </SectionBlock>

                    {validationIssues.length > 0 ? (
                        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            <p className="font-semibold">Please fill all required fields before saving:</p>
                            <ul className="mt-2 list-disc space-y-1 pl-5">
                                {validationIssues.slice(0, 10).map((issue, index) => (
                                    <li key={`${issue.scope}-${issue.field}-${issue.index ?? index}`}>
                                        {issue.scope === 'header'
                                            ? issue.fieldLabel
                                            : issue.scope === 'items'
                                              ? issue.fieldLabel
                                              : `${issue.itemLabel}: ${issue.fieldLabel}`}
                                    </li>
                                ))}
                                {validationIssues.length > 10 ? (
                                    <li>…and {validationIssues.length - 10} more missing fields</li>
                                ) : null}
                            </ul>
                        </div>
                    ) : null}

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
                            {processing ? 'Saving…' : 'Save FAQ'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
