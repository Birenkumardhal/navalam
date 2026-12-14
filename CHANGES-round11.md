# Navalam Foundation: round 11 changes (14-12-2026)

## Why Menus and Team show "Not found." on staging

**Root cause: the API on Render is not running this project's server code.** The website is up to date, but the server it talks to is an older or different version.

What I checked on the live API (`https://navalam.onrender.com`):
- `/api/health` returns `{"ok":true,"database":"up","uptime":…}`. The server code in this project (round 9 and round 10) returns only `{"ok":true}`. So Render is running a different build.
- `/api/menus/primary` returns an error. This route is public and always answers in round 10, so the Menus feature is not on Render.
- The Team page calls `/api/admin/permissions` to list the modules a teammate can open. That route does not exist on Render, so the page showed "Not found." and no checkboxes under "Selected menus".
- "Nalvalam Admin" in the admin is the name saved on the admin account in the database. Round 11 corrects the display name to "Navalam Admin" on the next server start, and the sign-in email stays the same. The tree logo image (`/images/logo.png`) itself still has the old spelling drawn into the picture. Send a corrected logo file if it should change.

**Nothing was wrong with the Menus or Team code itself.** Both work against this project's server. Round 11 also makes the admin clearer if this happens again:
- Menus now says "The website's server is running an older version…" instead of "Not found."
- Team now still shows all module checkboxes, using a built-in copy of the list, and shows the same notice.

## What you must redeploy (please follow in order)

1. **API on Render.** Deploy this round 11 code to the Render service, the same way it was set up: push it to the Git branch Render watches, then in Render use **Manual Deploy → Deploy latest commit**. Keep `CORS_ORIGINS=https://navalam.wildwebdigital.com` and your `MONGO_URI` in Render's Environment.
2. **Confirm Render runs the new code.** Open `https://navalam.onrender.com/api/health`. It must show `"version":"round-11"`. If it still shows `"database":"up","uptime"…`, Render is still on the old code: check which repository, branch and root directory the Render service uses.
3. **Website.** Run `npm ci` and `npm run build`. Delete the old files on staging, then upload the whole `dist/` folder, including the hidden `.htaccess`.
4. **Check.** In Admin → Menus you should see Primary Menu, Footer Menu and Footer Bottom Links. These are created on the first start. In Admin → Team, the module checkboxes appear, including "Menus".

## Images loading slowly

**Causes:**
- `public/images` held **97 MB** of photos saved as large PNG and JPG files. Some were up to 4096 px wide; `impact-news/hero-main.png` alone was 14.5 MB.
- Every image loaded at once, including those far down the page.
- Staging sent no cache headers for images, so browsers downloaded them again.
- Images uploaded in the admin come from Render. Render's free plan sleeps when idle, so the first visit after a pause waits for it to wake up.

**What I changed:**
- **WebP copies.** 121 photos now have a WebP copy next to the original: 96.3 MB became 10.9 MB in total (hero-main: 14.5 MB to 0.6 MB). Settings were quality 85 for photos, 90 for images with transparency, and at most 2560 px on the longest side, which is still sharp on high-resolution screens. I compared them side by side and there is no visible difference. The original files are kept, so nothing that points to them breaks.
- **The site uses the WebP automatically.** `src/lib/imageManifest.js` lists which images have a WebP copy, and the image component switches to it. Old paths saved in the database, such as seeded blog and cause images, benefit too. Background images on the Donate, Education Support, Food Distribution and News pages, and the admin logos, point straight at the WebP.
- **Lazy loading.** Images below the first screen now load only as the visitor scrolls near them, and they decode without blocking the page. The hero's first slide still loads first, with high priority.
- **Caching.** `.htaccess` now caches images and videos for 30 days, caches build files for a year, always fetches a fresh `index.html`, and compresses text files. If you ever run the site with `npm start`, `server/start.js` sends the same cache headers.
- **Not changed:** files uploaded through the admin are served as uploaded. For best speed, upload JPG or WebP photos no wider than about 2560 px. Hero images on Render will still be slow on the first visit after Render sleeps. A paid Render plan, or hosting the API where it stays awake, fixes that.

## Other changes
- `/api/health` now reports `version` and `features`, so you can check any deploy at a glance.
- The admin account's display name is corrected from "Nalvalam" to "Navalam" on start. Sign-in emails are not touched.

## Testing done
- `npx vite build` passes. `npx eslint .` shows 0 errors, with the same single warning as before.
- Headless Chrome against a mock API: the homepage now requests 22 WebP images instead of the large PNG/JPG files, and 30 images are lazy-loaded.
- Team page with the permissions route missing: the module checkboxes still show, including Menus.
- I could not deploy to Render or upload to staging from here. Step 2 above is the check that Render is on the new code.

## Files changed
- server/src/routes/api.js (health version)
- server/src/services/seed.js (admin display name spelling)
- server/start.js (cache headers when serving the site)
- public/.htaccess (image caching, WebP type, compression)
- public/images/**/*.webp (121 new WebP copies; originals unchanged)
- src/lib/imageManifest.js (new)
- src/components/ui/Image.jsx (WebP, lazy loading, async decoding)
- src/admin/permissions.js, src/admin/OfficeAdmin.jsx, src/admin/MenusAdmin.jsx (clear message and fallback when the server is outdated)
- src/admin/AdminApp.jsx, src/components/sections/donation/DonationPage.jsx, src/components/sections/programs/EducationSupportPage.jsx, src/components/sections/programs/InitiativeDetailPage.jsx, src/components/sections/impact-news/NewsAnnouncementsPage.jsx (WebP backgrounds and logos)
- CHANGES-round11.md (this file). Round 10 notes are still in CHANGES-round10.md.
