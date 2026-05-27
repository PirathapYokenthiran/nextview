import AdminLayout from '@/Layouts/AdminLayout';
import { Head, usePage } from '@inertiajs/react';

export default function Dashboard({ stats, charts, pageHealth, contentIssues, popupTimeline, popupCoverageByPage, activity }) {
    const user = usePage().props.auth?.user;

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />
            <div className="space-y-8">
                {/* Hero header */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 px-6 py-6 sm:px-8 sm:py-7">
                    <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">
                                Admin overview
                            </p>
                            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                                Welcome back{user?.name ? `, ${user.name}` : ''}.
                            </h2>
                            <p className="mt-2 max-w-xl text-sm text-slate-200/80">
                                Monitor pages, messages and settings for your Vbox TV site from a single clean dashboard.
                            </p>
                        </div>
                        <div className="flex gap-3 text-right">
                            <StatPill label="Pages" value={stats?.pages ?? 0} />
                            <StatPill label="Unread messages" value={stats?.unreadMessages ?? 0} />
                        </div>
                    </div>
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl" />
                    <div className="pointer-events-none absolute bottom-0 left-1/2 h-32 w-64 -translate-x-1/2 bg-white/5 backdrop-blur-xl" />
                </div>

                {/* Main stats grid */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <StatCard
                        label="Total pages"
                        value={stats?.pages ?? 0}
                        description="Manage content and layout for every public page."
                        icon="📄"
                    />
                    <StatCard
                        label="Contact messages"
                        value={stats?.messages ?? 0}
                        description="All enquiries sent from the contact form."
                        icon="✉️"
                        highlight
                    />
                    <StatCard
                        label="Unread messages"
                        value={stats?.unreadMessages ?? 0}
                        description="Messages waiting for your reply."
                        icon="⚡"
                    />
                </div>

                {/* Charts + insights */}
                <div className="grid grid-cols-1 gap-4 2xl:grid-cols-3">
                    <div className="space-y-4 2xl:col-span-2">
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                            <Card title="Messages last 7 days">
                                <AreaChart data={charts?.messagesPerDay ?? []} />
                            </Card>
                            <Card title="New users last 7 days">
                                <AreaChart data={charts?.usersPerDay ?? []} />
                            </Card>
                        </div>
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                            <Card title="Messages read vs unread">
                                <PieChart data={charts?.messagesStatus ?? []} labelKey="label" />
                            </Card>
                            <Card title="Active popups by type">
                                <BarChart
                                    data={charts?.popupsByType ?? []}
                                    valueKey="count"
                                    labelKey="label"
                                />
                            </Card>
                            <Card title="Channels per category">
                                <BarChart
                                    data={charts?.channelsPerCategory ?? []}
                                    valueKey="count"
                                    labelKey="label"
                                />
                            </Card>
                        </div>
                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                            <Card title="Popup coverage by page">
                                <BarChart
                                    data={popupCoverageByPage ?? []}
                                    valueKey="count"
                                    labelKey="title"
                                />
                            </Card>
                            <Card title="Popup schedule">
                                <PopupTimeline data={popupTimeline ?? []} />
                            </Card>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <Card title="Page health overview">
                            <PageHealthList items={pageHealth ?? []} />
                        </Card>
                        <Card title="Content issues">
                            <ContentIssuesSummary issues={contentIssues ?? {}} />
                        </Card>
                        <Card title="Recent activity">
                            <ActivityFeed items={activity ?? []} />
                        </Card>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

function StatPill({ label, value }) {
    return (
        <div className="rounded-xl bg-black/30 px-4 py-3 text-left shadow-sm ring-1 ring-white/10 min-w-[110px]">
            <p className="text-[11px] uppercase tracking-wide text-slate-200/70">{label}</p>
            <p className="mt-1 text-xl font-semibold text-white">{value}</p>
        </div>
    );
}

function StatCard({ label, value, description, icon, highlight = false }) {
    return (
        <div
            className={
                'relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md ' +
                (highlight ? 'border-emerald-200 ring-1 ring-emerald-100/80' : 'border-slate-200')
            }
        >
            <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-lg">
                    <span className="text-white">{icon}</span>
                </div>
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {label}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
                </div>
            </div>
            {description && (
                <p className="mt-3 text-sm text-slate-600">
                    {description}
                </p>
            )}
            {highlight && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-emerald-50/80 to-transparent" />
            )}
        </div>
    );
}

function Card({ title, children }) {
    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 px-6 py-5 shadow-[0_22px_60px_rgba(15,23,42,0.75)] min-h-[320px]">
            <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
            </div>
            {children}
        </div>
    );
}

function PageHealthList({ items }) {
    if (!items || !items.length) {
        return <p className="text-sm text-slate-400">No pages found.</p>;
    }
    return (
        <div className="space-y-2">
            {items.map((page) => (
                <div
                    key={page.id}
                    className="flex items-center justify-between rounded-xl border border-slate-800/60 bg-slate-900/60 px-3 py-2 text-xs"
                >
                    <div className="min-w-0">
                        <p className="truncate font-medium text-slate-100">{page.title}</p>
                        <p className="truncate text-[10px] text-slate-400">/{page.slug}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[11px] font-semibold text-emerald-300">
                            {page.sections} sections
                        </p>
                        <p className="text-[10px] text-slate-500">
                            {page.last_updated_at
                                ? new Date(page.last_updated_at).toLocaleDateString()
                                : '—'}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function ContentIssuesSummary({ issues }) {
    const totals = issues?.totals || {};
    const items = [
        {
            key: 'buttons_without_links',
            label: 'Buttons without links',
            value: totals.buttons_without_links ?? 0,
        },
        {
            key: 'popups_missing_image',
            label: 'Popups missing image',
            value: totals.popups_missing_image ?? 0,
        },
        {
            key: 'channels_missing_image',
            label: 'Channels missing image',
            value: totals.channels_missing_image ?? 0,
        },
        {
            key: 'channels_without_category',
            label: 'Channels without category',
            value: totals.channels_without_category ?? 0,
        },
    ];

    if (!items.some((i) => i.value > 0)) {
        return <p className="text-sm text-emerald-300">All good. No content issues detected.</p>;
    }

    return (
        <div className="space-y-2 text-sm">
            {items.map((item) => (
                <div key={item.key} className="flex items-center justify-between text-xs">
                    <span className="text-slate-200">{item.label}</span>
                    <span
                        className={
                            'ml-3 inline-flex min-w-[36px] items-center justify-center rounded-full px-2 py-0.5 text-[10px] ' +
                            (item.value > 0
                                ? 'bg-rose-500/20 text-rose-200'
                                : 'bg-emerald-500/15 text-emerald-200')
                        }
                    >
                        {item.value}
                    </span>
                </div>
            ))}
        </div>
    );
}

function ActivityFeed({ items }) {
    if (!items || !items.length) {
        return <p className="text-sm text-slate-400">No recent activity.</p>;
    }

    const typeColor = (type) => {
        if (type === 'page') return 'bg-sky-500/80';
        if (type === 'popup') return 'bg-amber-500/80';
        if (type === 'message') return 'bg-emerald-500/80';
        return 'bg-slate-500/80';
    };

    return (
        <div className="space-y-3">
            {items.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs">
                    <span className={`mt-0.5 h-1.5 w-1.5 rounded-full ${typeColor(item.type)}`} />
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] text-slate-100">
                            {item.label}: <span className="font-semibold">{item.title}</span>
                        </p>
                        <p className="text-[10px] text-slate-500">
                            {item.time ? new Date(item.time).toLocaleString() : ''}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function PopupTimeline({ data }) {
    if (!data || !data.length) {
        return <p className="text-sm text-slate-400">No popups configured yet.</p>;
    }

    return (
        <div className="space-y-2 text-xs">
            {data.map((popup) => {
                const isActive = popup.status;
                return (
                    <div
                        key={popup.id}
                        className="rounded-xl border border-slate-800/60 bg-slate-900/60 px-3 py-2"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                                <p className="truncate font-medium text-slate-100">{popup.title}</p>
                                <p className="truncate text-[10px] text-slate-400">
                                    {popup.type || 'Popup'} •{' '}
                                    {popup.start_date || '—'} → {popup.end_date || '—'}
                                </p>
                            </div>
                            <span
                                className={
                                    'inline-flex items-center rounded-full px-2 py-0.5 text-[10px] ' +
                                    (isActive
                                        ? 'bg-emerald-500/20 text-emerald-200'
                                        : 'bg-slate-700/70 text-slate-200')
                                }
                            >
                                {isActive ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function AreaChart({ data }) {
    if (!data.length) {
        return <p className="text-sm text-slate-400">No data yet.</p>;
    }
    const max = Math.max(...data.map((d) => d.count || 0)) || 1;
    return (
        <div className="relative h-80">
            <div className="absolute inset-0 grid grid-rows-4 gap-2">
                <div className="border-t border-dashed border-orange-500/20" />
                <div className="border-t border-dashed border-orange-500/20" />
                <div className="border-t border-dashed border-orange-500/20" />
                <div className="border-t border-dashed border-orange-500/20" />
            </div>
            <svg className="relative h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                {/* Area fill */}
                <path
                    d={buildAreaPath(data, max)}
                    fill="url(#messagesAreaGradient)"
                    stroke="none"
                />
                {/* Line on top */}
                <path
                    d={buildLinePath(data, max)}
                    fill="none"
                    stroke="#fb923c"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                {/* Dots */}
                {data.map((point, i) => {
                    const x = (i / Math.max(data.length - 1, 1)) * 100;
                    const y = 40 - (point.count / max) * 30 - 5;
                    return <circle key={`${point.date}-dot`} cx={x} cy={y} r="1.4" fill="#fed7aa" />;
                })}
                <defs>
                    <linearGradient id="messagesAreaGradient" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#fb923c" stopOpacity="0.45" />
                        <stop offset="100%" stopColor="#fb923c" stopOpacity="0.03" />
                    </linearGradient>
                </defs>
            </svg>
            <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                {data.map((d) => (
                    <span key={d.date} className="flex-1 text-center">
                        {new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' })}
                    </span>
                ))}
            </div>
        </div>
    );
}

function LineChart({ data }) {
    if (!data.length) {
        return <p className="text-sm text-slate-400">No data yet.</p>;
    }
    const max = Math.max(...data.map((d) => d.count || 0)) || 1;
    return (
        <div className="relative h-80">
                <div className="absolute inset-0 grid grid-rows-4 gap-2">
                    <div className="border-t border-dashed border-slate-700" />
                    <div className="border-t border-dashed border-slate-700" />
                    <div className="border-t border-dashed border-slate-700" />
                    <div className="border-t border-dashed border-slate-700" />
            </div>
            <svg className="relative h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                {data.map((point, i) => {
                    const x = (i / Math.max(data.length - 1, 1)) * 100;
                    const y = 40 - (point.count / max) * 32 - 4;
                    if (i === 0) return null;
                    const prev = data[i - 1];
                    const prevX = ((i - 1) / Math.max(data.length - 1, 1)) * 100;
                    const prevY = 40 - (prev.count / max) * 32 - 4;
                    return (
                        <line
                            key={point.date}
                            x1={prevX}
                            y1={prevY}
                            x2={x}
                            y2={y}
                            stroke="#f97316"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    );
                })}
                {data.map((point, i) => {
                    const x = (i / Math.max(data.length - 1, 1)) * 100;
                    const y = 40 - (point.count / max) * 32 - 4;
                    return <circle key={`${point.date}-dot`} cx={x} cy={y} r="1.6" fill="#fed7aa" />;
                })}
            </svg>
            <div className="mt-2 flex justify-between text-[10px] text-slate-400">
                {data.map((d) => (
                    <span key={`${d.date}-label`} className="flex-1 text-center">
                        {new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' })}
                    </span>
                ))}
            </div>
        </div>
    );
}

function PieChart({ data, labelKey = 'date' }) {
    if (!data.length) {
        return <p className="text-sm text-slate-400">No data yet.</p>;
    }
    const total = data.reduce((sum, d) => sum + (d.count || 0), 0) || 1;
    let cumulative = 0;
    const colors = ['#f97316', '#fb923c', '#facc15', '#22c55e', '#38bdf8', '#a855f7', '#e11d48'];

    return (
        <div className="flex items-center gap-4 text-slate-100">
            <svg viewBox="0 0 32 32" className="h-40 w-40">
                <g transform="translate(16,16)">
                    {data.map((d, i) => {
                        const value = d.count || 0;
                        const fraction = value / total;
                        const startAngle = cumulative * 2 * Math.PI;
                        const endAngle = (cumulative + fraction) * 2 * Math.PI;
                        cumulative += fraction;

                        const x1 = Math.cos(startAngle) * 16;
                        const y1 = Math.sin(startAngle) * 16;
                        const x2 = Math.cos(endAngle) * 16;
                        const y2 = Math.sin(endAngle) * 16;
                        const largeArc = fraction > 0.5 ? 1 : 0;

                        const pathData = `
                            M 0 0
                            L ${x1} ${y1}
                            A 16 16 0 ${largeArc} 1 ${x2} ${y2}
                            Z
                        `;

                        return (
                            <path
                                key={i}
                                d={pathData}
                                fill={colors[i % colors.length]}
                                className="transition-opacity duration-150 hover:opacity-80"
                            />
                        );
                    })}
                </g>
            </svg>
            <div className="flex-1 space-y-1">
                {data.map((d, i) => {
                    const value = d.count || 0;
                    const pct = ((value / total) * 100).toFixed(0);
                    return (
                        <div key={i} className="flex items-center justify-between gap-3 text-xs text-slate-300">
                            <div className="flex items-center gap-2">
                                <span
                                    className="h-2 w-2 rounded-full"
                                    style={{ backgroundColor: colors[i % colors.length] }}
                                />
                                <span>
                                    {labelKey === 'date'
                                        ? new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' })
                                        : d[labelKey]}
                                </span>
                            </div>
                            <span className="font-semibold text-slate-50">
                                {value} <span className="ml-1 text-[10px] text-slate-400">({pct}%)</span>
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function BarChart({ data, valueKey = 'count', labelKey = 'date' }) {
    if (!data.length) {
        return <p className="text-sm text-slate-400">No data yet.</p>;
    }
    const max = Math.max(...data.map((d) => d[valueKey] || 0)) || 1;
    return (
        <div className="flex items-end justify-between gap-4 py-4 h-72">
            {data.map((d, idx) => (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                    <div
                        className="w-full rounded-t-md bg-gradient-to-t from-orange-500 to-amber-300 shadow-md"
                        style={{
                            height: `${((d[valueKey] || 0) / max) * 200 + 16}px`,
                        }}
                    />
                    <span className="truncate text-[11px] text-slate-300">
                        {labelKey === 'date'
                            ? new Date(d[labelKey]).toLocaleDateString(undefined, { weekday: 'short' })
                            : `${d[labelKey]} (${d[valueKey] ?? 0})`}
                    </span>
                </div>
            ))}
        </div>
    );
}

function buildLinePath(data, max) {
    if (!data.length) return '';
    const points = data.map((point, i) => {
        const x = (i / Math.max(data.length - 1, 1)) * 100;
        const y = 40 - (point.count / max) * 30 - 5;
        return `${x},${y}`;
    });
    return `M ${points.join(' L ')}`;
}

function buildAreaPath(data, max) {
    if (!data.length) return '';
    const coords = data.map((point, i) => {
        const x = (i / Math.max(data.length - 1, 1)) * 100;
        const y = 40 - (point.count / max) * 30 - 5;
        return `${x},${y}`;
    });
    const firstX = 0;
    const lastX = 100;
    const topPath = coords.join(' L ');
    return `M ${firstX},40 L ${topPath} L ${lastX},40 Z`;
}
