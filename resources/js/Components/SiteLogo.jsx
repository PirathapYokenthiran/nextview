import { usePage } from '@inertiajs/react';
import { getSiteName } from '@/utils/site';

/**
 * Brand mark: uses settings.site_logo image when set; otherwise ✔ + site name.
 * @param {'nav'|'footer'} variant — layout and colors for header vs footer
 * @param {boolean} [isLightBg] — when variant=nav, true on pages with a light header (e.g. About Us)
 */
export default function SiteLogo({ variant = 'nav', isLightBg = false }) {
    const settings = usePage().props.settings || {};
    const siteName = getSiteName(settings);
    const src = (settings.site_logo || '').trim();

    const navImgClass =
        variant === 'nav'
            ? 'max-h-16 w-auto max-w-[340px] sm:max-h-[4.75rem] object-contain object-left'
            : 'max-h-[4.75rem] w-auto max-w-[380px] sm:max-h-20 object-contain object-left';

    const fallbackText =
        variant === 'footer'
            ? 'flex items-center text-xl font-bold text-white'
            : isLightBg
              ? 'flex items-center text-2xl font-bold text-gray-900'
              : 'flex items-center text-2xl font-bold text-white';

    const checkClass =
        variant === 'footer'
            ? 'mr-1 text-vbox-red'
            : isLightBg
              ? 'mr-1 text-vbox-red'
              : 'mr-1 text-vbox-red';

    if (src) {
        return <img src={src} alt={siteName} className={navImgClass} loading="lazy" />;
    }

    return (
        <span className={fallbackText}>
            <span className={checkClass}>✔</span>
            {siteName}
        </span>
    );
}
