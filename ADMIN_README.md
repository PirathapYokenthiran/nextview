# Admin Dashboard

## Setup

1. **Run migrations** (creates `users.is_admin`, `settings`, `pages`, `page_sections`, `contact_messages`):

   ```bash
   php artisan migrate
   ```

2. **Seed default pages and make first user admin**:

   ```bash
   php artisan db:seed
   ```

   This will:
   - Create general settings (site name, email, footer text).
   - Set the **first user** in the `users` table as admin (`is_admin = 1`). If no user exists, creates `admin@vboxtv.com` with password from your `.env` / factory.
   - Create pages: About Us, Home, Services, Contact with optional sections (e.g. About Us has a `blog_header` section).

3. **Log in** with an admin user, then open:

   ```
   http://127.0.0.1:8000/admin
   ```

## Admin features

- **Dashboard** – Stats (pages, contact messages, unread messages).
- **General Settings** – Site name, email, contact phone, footer text (saved to `settings` table).
- **Pages** – List of pages; click a page to edit its **sections**. Each section has a `key` and JSON `content`. Changing and saving section content updates the live site where that content is used.
- **Contact Messages** – View and mark as read messages sent from the contact form.
- **Admin Profile** – Change admin name and password.

## How customization is reflected on the site

- **Settings** – Shared globally as `settings` in Inertia props. Use `usePage().props.settings` in any page to show site name, email, etc.
- **Page sections** – The About Us route loads the `about-us` page and passes `pageSections` (keyed by section key). The About Us page uses `pageSections.blog_header?.title`, `pageSections.blog_header?.linkText`, etc. So editing the **blog_header** section in Admin → Pages → About Us updates that block on the live About Us page.
- To make more sections editable: add more section keys in the seeder or from the Admin (edit page → edit section content as JSON). Then in the frontend component use `pageSections.section_key?.field_name ?? default`.

## Making another user admin

In phpMyAdmin (or MySQL), set `is_admin = 1` for the desired user in the `users` table.

## Contact form

The contact form at `/contact` submits to `POST /contact` and stores messages in `contact_messages`. Admins can view them under **Admin → Contact Messages**.
