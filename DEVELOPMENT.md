# Seeing your code and image changes

This app uses **Vite** to build JavaScript and CSS. The browser loads the **built** files from `public/build/`, not the source files directly. So edits to `Welcome.jsx` or images do not appear until you do one of the following.

## Option 1: Use the dev server (recommended)

1. In a terminal, from the project folder run:
   ```bash
   npm run dev
   ```
2. Leave that running. Start Laravel (e.g. `php artisan serve`) in another terminal if needed.
3. Open the site in the browser. When you change `resources/js/Pages/Welcome.jsx` or `resources/css/app.css`, Vite will rebuild and the page will update (or refresh the page to see changes).
4. If you don’t see updates: do a **hard refresh** (Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac).

## Option 2: Build after each change

If you are not running `npm run dev`:

1. After changing JS/CSS or images, run:
   ```bash
   npm run build
   ```
2. Do a **hard refresh** in the browser (Ctrl+Shift+R).

## If changes still don’t appear

- **Hard refresh:** Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac).
- **Clear Laravel caches:** `php artisan optimize:clear`
- **Images:** Replace the files in `public/images/` and hard refresh. If the filename is the same, the browser may cache the old image; try a different filename or clear the browser cache for the site.
