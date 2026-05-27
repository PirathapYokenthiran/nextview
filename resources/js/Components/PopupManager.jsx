import { usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';

const typeBadges = {
    announcement: '🔥 New update',
    offer: '💸 Limited offer',
    news: '📰 Latest news',
    notice: '📢 Notice',
};

export default function PopupManager() {
    const { popups: rawPopups } = usePage().props;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visible, setVisible] = useState(false);

    const popups = Array.isArray(rawPopups) ? rawPopups : [];
    const current = popups[currentIndex] ?? null;

    useEffect(() => {
        if (popups.length === 0) return;
        setCurrentIndex(0);
        setVisible(true);
    }, [popups.length]);

    const close = () => {
        if (currentIndex < popups.length - 1) {
            setCurrentIndex((i) => i + 1);
        } else {
            setVisible(false);
        }
    };

    if (!visible || !current) return null;

    const popupType = current.popup_type;
    const badgeText = typeBadges[popupType] || current.type_label || popupType;
    const message = current.message;
    const image = current.image;
    const buttonLink = current.button_link;
    const buttonText = current.button_text || 'Learn more';

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 py-6 sm:px-6">
            {/* Overlay with fade */}
            <div
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm animate-[fade-in_200ms_ease-out]"
                onClick={close}
                aria-hidden
            />

            {/* Glassmorphism popup */}
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="popup-title"
                className="relative z-[10000] w-full max-w-md rounded-3xl border border-white/15 bg-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/70 to-slate-900/90 p-5 text-white shadow-[0_24px_80px_rgba(15,23,42,0.8)] backdrop-blur-2xl animate-[scale-fade-in_220ms_ease-out] sm:p-6"
            >
                {/* Close button */}
                <button
                    type="button"
                    onClick={close}
                    className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-slate-200 shadow-sm ring-1 ring-white/15 transition-transform duration-150 hover:bg-white/20 hover:text-white hover:rotate-90"
                    aria-label="Close"
                >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>

                <div className="flex flex-col gap-4">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 self-start rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                        <span>{badgeText}</span>
                    </div>

                    {/* Content row */}
                    <div className="flex gap-4">
                        {/* Image / icon with float animation */}
                        <div className="relative mt-1 hidden sm:block">
                            <div className="absolute -inset-1 rounded-2xl bg-emerald-400/20 blur-xl" />
                            <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-slate-900/80 ring-1 ring-white/10 animate-[float_4s_ease-in-out_infinite]">
                                {image ? (
                                    <img
                                        src={image}
                                        alt="Popup illustration"
                                        className="h-full w-full object-cover"
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />
                                ) : (
                                    <span className="text-3xl">📢</span>
                                )}
                            </div>
                        </div>

                        {/* Text content */}
                        <div className="flex-1 space-y-2">
                            <h2 id="popup-title" className="text-lg font-semibold leading-snug sm:text-xl">
                                {current.title}
                            </h2>
                            {message && (
                                <p className="text-xs text-slate-200/80 sm:text-sm whitespace-pre-wrap">
                                    {message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
                            {buttonLink && (
                                <a
                                    href={buttonLink}
                                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 transition hover:brightness-110 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-300"
                                    onClick={close}
                                >
                                    {buttonText}
                                </a>
                            )}
                            <button
                                type="button"
                                onClick={close}
                                className="inline-flex flex-1 items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-100 shadow-sm transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-slate-300/30"
                            >
                                Maybe later
                            </button>
                        </div>
                    </div>
                </div>
                <style>{`
                    @keyframes scale-fade-in {
                        0% { opacity: 0; transform: scale(0.9) translateY(8px); }
                        100% { opacity: 1; transform: scale(1) translateY(0); }
                    }
                    @keyframes fade-in {
                        0% { opacity: 0; }
                        100% { opacity: 1; }
                    }
                    @keyframes float {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-6px); }
                    }
                `}</style>
            </div>
        </div>
    );
}
