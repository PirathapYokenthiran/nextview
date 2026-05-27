/**
 * Beige coverage-style card matching Buy Now screenshot design.
 * Uses a native anchor so navigation always works.
 */
export default function CoverageStyleCard({ href, image, title, subtitle, imageAlt, className = '', isActive = false }) {
    const url = resolveCoverageCardLink({ link: href, title });

    return (
        <a
            href={url}
            className={`coverage-card group relative z-10 flex min-h-[240px] w-full max-w-[280px] flex-col items-stretch rounded-2xl p-6 shadow-lg transition hover:shadow-xl ${className} ${
                isActive ? 'ring-2 ring-vbox-red ring-offset-2 ring-offset-[#382728]' : ''
            }`.trim()}
            style={{ backgroundColor: '#EDEAE5' }}
            aria-current={isActive ? 'page' : undefined}
        >
            <div className="flex h-20 w-full shrink-0 items-center justify-center">
                <img
                    src={image}
                    alt={imageAlt ?? title}
                    className="card-flag h-16 w-auto max-w-full rounded-lg object-contain md:h-20"
                />
            </div>
            <p className="mt-3 w-full text-left text-xl font-bold leading-tight text-[#333333]">{title}</p>
            {subtitle ? (
                <p className="mt-1 w-full text-left text-sm leading-snug text-[#555555]">{subtitle}</p>
            ) : null}
            <span className="mt-2 w-full text-left text-sm font-normal leading-none text-[#333333] transition group-hover:text-vbox-red">
                Click Here <span className="text-vbox-red">↑</span>
            </span>
        </a>
    );
}

export function regionSlugFromTitle(title = '') {
    const normalized = String(title).trim().toLowerCase();
    if (normalized === 'other countries') return 'other-countries';
    return normalized.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

export function resolveCoverageCardLink(card) {
    const link = (card?.link ?? card?.link_url ?? card?.href ?? '').trim();
    if (link && link !== '#') {
        return link.startsWith('/') || /^https?:\/\//i.test(link) ? link : `/${link}`;
    }
    const slug = card?.slug ?? regionSlugFromTitle(card?.title ?? '');
    return slug ? `/packages/${slug}` : '/buy-now';
}
