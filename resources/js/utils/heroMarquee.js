export const HERO_MARQUEE_DEFAULTS = {
    row1: ['/images/unnamed.jpg', '/images/game-of-thrones.jpg', '/images/the-dark-reign-of-the-shelby-family.jpg'],
    row2: ['/images/game-of-thrones.jpg', '/images/the-dark-reign-of-the-shelby-family.jpg', '/images/unnamed.jpg'],
    row3: ['/images/the-dark-reign-of-the-shelby-family.jpg', '/images/unnamed.jpg', '/images/game-of-thrones.jpg'],
};

const padRow = (items) => {
    const list = [...(Array.isArray(items) ? items : [])].map((s) => (s || '').trim());
    while (list.length < 3) {
        list.push('');
    }
    return list.slice(0, 3);
};

/** Raw paths from DB for admin forms (empty slots stay empty). */
export function heroMarqueeRawFromContent(content = {}) {
    if (Array.isArray(content.row1) || Array.isArray(content.row2) || Array.isArray(content.row3)) {
        return {
            row1: padRow(content.row1),
            row2: padRow(content.row2),
            row3: padRow(content.row3),
        };
    }

    return {
        row1: padRow(content.row1?.[0] ? [content.row1[0]] : []),
        row2: padRow([content.row2_left, content.row2_center, content.row2_right]),
        row3: padRow(content.row3?.[0] ? [content.row3[0]] : []),
    };
}

/** Normalize for public site (fills empty slots with defaults). */
export function normalizeHeroMarquee(raw = {}) {
    const rows = heroMarqueeRawFromContent(raw);

    const withFallback = (items, fallbackRow) => {
        const filled = items.filter(Boolean);
        if (!filled.length) {
            return [...fallbackRow];
        }
        while (filled.length < 3) {
            filled.push(filled[filled.length - 1]);
        }
        return filled.slice(0, 3);
    };

    return {
        row1: withFallback(rows.row1, HERO_MARQUEE_DEFAULTS.row1),
        row2: withFallback(rows.row2, HERO_MARQUEE_DEFAULTS.row2),
        row3: withFallback(rows.row3, HERO_MARQUEE_DEFAULTS.row3),
    };
}

export function parseHeroMarqueeForm(json) {
    try {
        const parsed = JSON.parse(json || '{}');
        return {
            row1: padRow(parsed.row1),
            row2: padRow(parsed.row2),
            row3: padRow(parsed.row3),
        };
    } catch {
        return { row1: ['', '', ''], row2: ['', '', ''], row3: ['', '', ''] };
    }
}

export function heroMarqueeToFormJson(content) {
    return JSON.stringify(heroMarqueeRawFromContent(content || {}));
}

export function getCsrfToken() {
    const csrf = document.cookie.split('; ').find((r) => r.startsWith('XSRF-TOKEN='));
    return csrf ? decodeURIComponent(csrf.split('=')[1]) : '';
}
