/** Ultra-smooth scroll presets for all public pages */

export const premiumEase = [0.19, 1, 0.22, 1];
export const smoothEase = [0.25, 0.46, 0.45, 0.94];

export const defaultViewport = {
    once: true,
    amount: 0.22,
    margin: '0px 0px -20px 0px',
};

const tween = (hidden, visible, duration = 0.65) => ({
    hidden,
    visible: {
        ...visible,
        transition: {
            duration,
            ease: premiumEase,
            ...(visible.transition ?? {}),
        },
    },
});

export const scrollVariants = {
    none: { hidden: {}, visible: {} },
    silky: tween({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.6),
    reveal: tween({ opacity: 0, y: 14 }, { opacity: 1, y: 0 }, 0.62),
    fadeUp: tween({ opacity: 0, y: 16 }, { opacity: 1, y: 0 }, 0.64),
    fadeIn: tween({ opacity: 0 }, { opacity: 1 }, 0.55),
    softZoom: tween(
        { opacity: 0, scale: 0.985, y: 6 },
        { opacity: 1, scale: 1, y: 0 },
        0.68,
    ),
    scaleIn: tween({ opacity: 0, scale: 0.99 }, { opacity: 1, scale: 1 }, 0.58),
    slideLeft: tween({ opacity: 0, x: 18 }, { opacity: 1, x: 0 }, 0.64),
    slideRight: tween({ opacity: 0, x: -18 }, { opacity: 1, x: 0 }, 0.64),
    slideUp: tween({ opacity: 0, y: 18 }, { opacity: 1, y: 0 }, 0.62),
    zoomOut: tween(
        { opacity: 0, scale: 0.985, y: 6 },
        { opacity: 1, scale: 1, y: 0 },
        0.68,
    ),
};

export const staggerSpeeds = {
    default: { staggerChildren: 0.06, delayChildren: 0.03 },
    cards: { staggerChildren: 0.07, delayChildren: 0.04 },
    tight: { staggerChildren: 0.04, delayChildren: 0.02 },
    relaxed: { staggerChildren: 0.08, delayChildren: 0.05 },
    list: { staggerChildren: 0.05, delayChildren: 0.06 },
};

export const staggerItems = {
    silky: scrollVariants.silky,
    fadeUp: scrollVariants.fadeUp,
    reveal: scrollVariants.reveal,
    scaleIn: scrollVariants.scaleIn,
    softZoom: scrollVariants.softZoom,
    slideLeft: scrollVariants.slideLeft,
    slideRight: scrollVariants.slideRight,
};

export function getStaggerContainer(speed = 'default', extraDelay = 0) {
    const timing = staggerSpeeds[speed] ?? staggerSpeeds.default;
    return {
        hidden: {},
        visible: {
            transition: {
                ...timing,
                delayChildren: timing.delayChildren + extraDelay,
            },
        },
    };
}

export const heroStaggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.07,
            delayChildren: 0.1,
        },
    },
};

export const heroItemVariant = tween({ opacity: 0, y: 10 }, { opacity: 1, y: 0 }, 0.55);

/** GPU-friendly styles applied to animated wrappers */
export const motionStyle = {
    willChange: 'transform, opacity',
    backfaceVisibility: 'hidden',
};
