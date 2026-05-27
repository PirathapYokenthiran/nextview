import { Head, Link, usePage } from '@inertiajs/react';
import { useState, useMemo, useEffect, useRef } from 'react';
import SiteLayout from '@/Layouts/SiteLayout';
import { MotionReveal, MotionStagger, MotionStaggerItem } from '@/Components/motion';
import { getSiteName } from '@/utils/site';

const SIDEBAR_ITEMS = [
    { id: 'all', label: 'All Channels', icon: 'globe', count: 520 },
    { id: 'favorites', label: 'Favorites', icon: 'heart', count: 0 },
];
const CATEGORIES = [
    { id: 'tamil', label: 'Tamil', count: 75 },
    { id: 'sinhala', label: 'Sinhala', count: 25 },
    { id: 'sports', label: 'Sports', count: 48 },
    { id: 'kids', label: 'Kids', count: 71 },
    { id: 'religion', label: 'Religion', count: 8 },
];

function getDefaultSidebar() { return SIDEBAR_ITEMS; }
function getDefaultCategories() { return CATEGORIES; }

const MOCK_CHANNELS = [
    { id: 1, name: 'Thaaitv', category: 'tamil', hd: false, popular: false },
    { id: 2, name: 'Star Vijay TV', category: 'tamil', hd: false, popular: true },
    { id: 3, name: 'Star Vijay HD', category: 'tamil', hd: true, popular: true },
    { id: 4, name: 'Star Vijay Europe', category: 'tamil', hd: false, popular: false },
    { id: 5, name: 'Vijay Super', category: 'tamil', hd: false, popular: false },
    { id: 6, name: 'Zee Tamil', category: 'tamil', hd: false, popular: true },
    { id: 7, name: 'Sun TV', category: 'tamil', hd: false, popular: true },
    { id: 8, name: 'Sports 1 HD', category: 'sports', hd: true, popular: true },
    { id: 9, name: 'Sports 2', category: 'sports', hd: false, popular: false },
    { id: 10, name: 'Kids Channel', category: 'kids', hd: false, popular: false },
    { id: 11, name: 'Sinhala TV', category: 'sinhala', hd: false, popular: false, news: true },
    { id: 12, name: 'Religion Channel', category: 'religion', hd: false, popular: false },
];

function IconGlobe({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 002.5-2.5V3.935M12 12a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
    );
}
function IconHeart({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
    );
}
function IconMonitor({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    );
}
function IconSoccer({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );
}
function IconKids({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    );
}
function IconReligion({ className = 'w-5 h-5' }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
    );
}

function getCategoryIcon(id) {
    if (id === 'sports') return IconSoccer;
    if (id === 'kids') return IconKids;
    if (id === 'religion') return IconReligion;
    return IconMonitor;
}

export default function ChannelList({ pageSections = {} }) {
    const { settings = {} } = usePage().props;
    const sidebarSection = pageSections.sidebar || {};
    const headerSection = pageSections.header || {};
    const sidebarItems = sidebarSection.items ?? getDefaultSidebar();
    const categories = sidebarSection.categories ?? getDefaultCategories();
    const cmsChannelsRaw = sidebarSection.channels;
    const hasCmsChannels = Array.isArray(cmsChannelsRaw) && cmsChannelsRaw.length > 0;
    const BASE_CHANNELS = hasCmsChannels
        ? cmsChannelsRaw.map((ch, index) => {
            const img = ch.image ?? '';
            const image = (img !== '' && String(img).toLowerCase() !== 'null') ? String(img) : '';
            return {
                id: ch.id ?? `cms-${index}`,
                name: ch.name ?? '',
                category: ch.category ?? 'tamil',
                image,
                hd: Boolean(ch.hd),
                popular: Boolean(ch.popular),
                news: Boolean(ch.news),
            };
        })
        : MOCK_CHANNELS;
    const siteName = getSiteName(settings);
    const [activeId, setActiveId] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('default');
    const [sortMenuOpen, setSortMenuOpen] = useState(false);
    const [favorites, setFavorites] = useState(new Set());
    const headerMainTitle = (headerSection.mainTitle ?? '').trim();
    const sortMenuRef = useRef(null);

    const categoryCounts = useMemo(() => {
        const counts = {};
        BASE_CHANNELS.forEach((channel) => {
            const key = channel.category ?? '';
            counts[key] = (counts[key] ?? 0) + 1;
        });
        return counts;
    }, [BASE_CHANNELS]);

    const categoriesWithCounts = useMemo(
        () => categories.map((cat) => ({ ...cat, count: categoryCounts[cat.id] ?? 0 })),
        [categories, categoryCounts]
    );

    const sidebarItemsWithCounts = useMemo(
        () =>
            sidebarItems.map((item) => {
                if (item.id === 'all') {
                    return { ...item, count: BASE_CHANNELS.length };
                }
                if (item.id === 'favorites') {
                    return { ...item, count: favorites.size };
                }
                return item;
            }),
        [sidebarItems, BASE_CHANNELS.length, favorites.size]
    );

    const filteredChannels = useMemo(() => {
        let list = BASE_CHANNELS;
        if (activeId === 'favorites') {
            list = list.filter((c) => favorites.has(c.id));
        } else if (activeId !== 'all') {
            list = list.filter((c) => c.category === activeId);
        }
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            list = list.filter((c) => c.name.toLowerCase().includes(q));
        }
        if (sortBy === 'popularity') {
            list = list.filter((c) => c.popular);
        }
        return list;
    }, [activeId, searchQuery, favorites, BASE_CHANNELS, sortBy]);

    const sortedChannels = useMemo(() => {
        const list = [...filteredChannels];

        if (sortBy === 'az') {
            list.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === 'popularity') {
            list.sort((a, b) => {
                const bScore = b.popular ? 1 : 0;
                const aScore = a.popular ? 1 : 0;
                if (bScore !== aScore) return bScore - aScore;
                return a.name.localeCompare(b.name);
            });
        }

        return list;
    }, [filteredChannels, sortBy, favorites]);

    const toggleFavorite = (id) => {
        setFavorites((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    useEffect(() => {
        const onDocumentClick = (event) => {
            if (!sortMenuRef.current) return;
            if (!sortMenuRef.current.contains(event.target)) {
                setSortMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', onDocumentClick);
        return () => document.removeEventListener('mousedown', onDocumentClick);
    }, []);

    const sortLabel = sortBy === 'az' ? 'A - Z' : sortBy === 'popularity' ? 'Popularity' : 'Default';

    return (
        <>
            <Head title={`Channel List - ${siteName}`} />
            <SiteLayout>
                <div className="flex flex-1 min-h-0 bg-vbox-dark text-white">
                {/* ========== SIDEBAR ========== */}
                <MotionReveal as="aside" variant="slideRight" amount={0.1} className="flex w-64 flex-col border-r border-white/10 bg-[rgb(18,26,26)]">
                    <div className="border-b border-white/10 p-4">
                        <Link href="/" className="flex flex-col gap-0.5">
                            <p className="text-xs text-white/80">
                                {sidebarSection.brandSubtitle ?? headerSection.sidebarTopTitle ?? headerSection.brandSubtitle ?? 'VboxTV Channel Hub'}
                            </p>
                        </Link>
                    </div>
                    <nav className="flex-1 overflow-y-auto p-3">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/60">{sidebarSection.browseLabel ?? 'Browse Channels'}</p>
                        {sidebarItemsWithCounts.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveId(item.id)}
                                className={`mb-1 flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${activeId === item.id ? 'bg-blue-600/80 text-white' : 'text-white/90 hover:bg-white/10'
                                    }`}
                            >
                                <span className="flex items-center gap-2">
                                    {item.icon === 'globe' && <IconGlobe className="w-5 h-5" />}
                                    {item.icon === 'heart' && <IconHeart className="w-5 h-5" />}
                                    {item.label}
                                </span>
                                <span className="rounded-full bg-vbox-red px-2 py-0.5 text-xs font-medium text-white">
                                    {item.count}
                                </span>
                            </button>
                        ))}
                        <p className="mt-4 mb-2 text-xs font-semibold uppercase tracking-wider text-white/60">{sidebarSection.categoriesLabel ?? 'Categories'}</p>
                        {categoriesWithCounts.map((cat) => {
                            const Icon = getCategoryIcon(cat.id);
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setActiveId(cat.id)}
                                    className={`mb-1 flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition ${activeId === cat.id ? 'bg-blue-600/80 text-white' : 'text-white/90 hover:bg-white/10'
                                        }`}
                                >
                                    <span className="flex items-center gap-2">
                                        <Icon className="w-5 h-5" />
                                        {cat.label}
                                    </span>
                                    <span className="rounded-full bg-vbox-red px-2 py-0.5 text-xs font-medium text-white">{cat.count}</span>
                                </button>
                            );
                        })}
                    </nav>
                </MotionReveal>

                {/* ========== MAIN (no site footer) ========== */}
                <MotionReveal as="main" variant="reveal" delay={0.06} className="flex flex-1 flex-col overflow-hidden">
                    <MotionReveal variant="silky" className="flex items-center justify-between px-6 py-5" style={{ background: 'linear-gradient(90deg, #1B1D2C 0%, #252840 50%, #1B1D2C 100%)' }}>
                        <div className="flex items-center gap-3">
                            <div>
                                <div className="text-xl font-bold leading-tight md:text-2xl">
                                    {headerMainTitle ? (
                                        <span className="bg-gradient-to-r from-pink-500 via-red-500 to-amber-400 bg-clip-text text-transparent">
                                            {headerMainTitle}
                                        </span>
                                    ) : (
                                        <>
                                            <span className="bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">{headerSection.titleLine1 ?? 'VboxTV'}</span>
                                            <span className="bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">{headerSection.titleLine2 ?? ' Channel'}</span>
                                            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">{headerSection.titleLine3 ?? ' Hub'}</span>
                                        </>
                                    )}
                                </div>
                                <p className="mt-0.5 text-sm font-normal text-white">{headerSection.subtitle ?? 'Experience the Best Tamil Entertainment'}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2F3140] text-white transition hover:bg-[#3d3f52]" aria-label="Search">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </button>
                            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2F3140] text-white transition hover:bg-[#3d3f52]" aria-label="Favorites">
                                <IconHeart className="h-5 w-5" />
                            </button>
                            <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2F3140] text-white transition hover:bg-[#3d3f52]" aria-label="Settings">
                                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            </button>
                        </div>
                    </MotionReveal>

                    <div className="flex-1 overflow-y-auto bg-[rgb(29,37,38)] p-6">
                        <div className="mx-auto max-w-4xl">
                            <input
                                type="search"
                                placeholder={pageSections.search?.placeholder ?? 'Search for a channel (e.g., Star Vijay, Zee Tamil)...'}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-[rgb(29,37,38)] mx-auto w-full max-w-lg rounded-3xl border border-[#444444] bg-[#222222] px-5 py-3 text-white placeholder-[#A0A0A0] focus:border-[#666666] focus:outline-none focus:ring-1 focus:ring-[#666666]"
                            />
                            <div className="mt-4 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="relative" ref={sortMenuRef}>
                                        <button
                                            type="button"
                                            onClick={() => setSortMenuOpen((v) => !v)}
                                            className="flex items-center gap-1.5 rounded-lg border border-[#444444] bg-[#2C2C2C] px-3 py-2 text-sm text-[#E0E0E0]"
                                        >
                                            Sort: {sortLabel}
                                            <svg className="h-4 w-4 text-vbox-red" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                        </button>
                                        {sortMenuOpen && (
                                            <div className="absolute left-0 z-20 mt-2 w-40 overflow-hidden rounded-lg border border-[#444444] bg-[#2C2C2C] shadow-lg">
                                                {[
                                                    { id: 'default', label: 'Default' },
                                                    { id: 'az', label: 'A - Z' },
                                                    { id: 'popularity', label: 'Popularity' },
                                                ].map((option) => (
                                                    <button
                                                        key={option.id}
                                                        type="button"
                                                        onClick={() => {
                                                            setSortBy(option.id);
                                                            setSortMenuOpen(false);
                                                        }}
                                                        className={`block w-full px-3 py-2 text-left text-sm transition ${
                                                            sortBy === option.id
                                                                ? 'bg-[#3B3E53] text-white'
                                                                : 'text-[#E0E0E0] hover:bg-[#36394A]'
                                                        }`}
                                                    >
                                                        {option.label}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex overflow-hidden rounded-lg border border-[#444444]">
                                    <button
                                        type="button"
                                        onClick={() => setViewMode('grid')}
                                        className={`px-4 py-2 text-sm transition ${viewMode === 'grid' ? 'bg-[#2196F3] text-white' : 'bg-[#2C2C2C] text-[#A0A0A0] hover:bg-[#363636]'}`}
                                        aria-label="Grid view"
                                    >
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setViewMode('list')}
                                        className={`px-4 py-2 text-sm transition ${viewMode === 'list' ? 'bg-[#2196F3] text-white' : 'bg-[#2C2C2C] text-[#A0A0A0] hover:bg-[#363636]'}`}
                                        aria-label="List view"
                                    >
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
                                    </button>
                                </div>
                            </div>

                            <MotionStagger speed="tight" className={viewMode === 'grid' ? 'mt-6 grid grid-cols-5 gap-x-2 gap-y-4 justify-items-center' : 'mt-6 flex flex-col gap-2'}>
                                {sortedChannels.length === 0 ? (
                                    <p className="col-span-full py-12 text-center text-[#A0A0A0]">No channels match.</p>
                                ) : (
                                    sortedChannels.map((ch) => (
                                        <MotionStaggerItem
                                            key={ch.id}
                                            variant="scaleIn"
                                            className={`flex w-full max-w-[165px] items-center rounded-xl border border-[#444444]/60 py-5 px-4 min-h-[200px] transition-all duration-300 ease-out hover:scale-[1.02] hover:shadow-[0_8px_28px_8px_rgba(77,171,247,0.55)] ${viewMode === 'list' ? 'max-w-none flex-row gap-4 min-h-0 py-4' : 'flex-col'}`}
                                            style={{ backgroundColor: 'rgb(30, 32, 45)' }}
                                        >
                                            <div className="relative flex-shrink-0">
                                                {ch.image ? (
                                                    <img
                                                        src={ch.image}
                                                        alt={ch.name}
                                                        className="h-20 w-20 rounded-full border border-white/20 object-cover bg-white/10"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                            const fallback = e.target.nextElementSibling;
                                                            if (fallback) fallback.style.display = 'flex';
                                                        }}
                                                    />
                                                ) : null}
                                                <div
                                                    className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#1A1A1A] text-xl font-bold"
                                                    style={ch.image ? { display: 'none' } : undefined}
                                                >
                                                    {ch.name.charAt(0)}
                                                </div>
                                                {(ch.hd || ch.news) && (
                                                    <div className="absolute -top-0.5 -right-0.5 flex flex-col gap-1">
                                                        {ch.hd && (
                                                            <span className="rounded bg-vbox-red px-1.5 py-0.5 text-[10px] font-bold text-white">HD</span>
                                                        )}
                                                        {ch.news && (
                                                            <span className="rounded bg-orange-500 px-1.5 py-0.5 text-[10px] font-bold text-white">NEWS</span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                            <div className={`min-w-0 flex-1 ${viewMode === 'grid' ? 'mt-3 text-center' : 'text-left'}`}>
                                                <p className="truncate text-sm font-medium text-white">{ch.name}</p>
                                                <button
                                                    type="button"
                                                    onClick={() => toggleFavorite(ch.id)}
                                                    className="mt-1 text-[#A0A0A0] transition hover:text-vbox-red"
                                                    aria-label={favorites.has(ch.id) ? 'Remove from favorites' : 'Add to favorites'}
                                                >
                                                    <IconHeart className={`inline h-4 w-4 ${favorites.has(ch.id) ? 'fill-vbox-red text-vbox-red' : ''}`} />
                                                </button>
                                            </div>
                                        </MotionStaggerItem>
                                    ))
                                )}
                            </MotionStagger>
                        </div>
                    </div>
                </MotionReveal>
                </div>
            </SiteLayout>
        </>
    );
}
