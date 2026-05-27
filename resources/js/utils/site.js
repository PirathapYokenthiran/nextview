export function getSiteName(settings = {}, fallback = 'Vbox TV') {
    const name = String(settings?.site_name ?? '').trim();
    return name || fallback;
}
