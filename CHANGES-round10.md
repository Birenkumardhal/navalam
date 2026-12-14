# Navalam Foundation: round 10 changes (14-12-2026)

## 1. Staging issues: what was wrong

**Cause (confirmed).** On staging, the website and the API live on two different domains:
- The website (the built `dist` folder) is on `navalam.wildwebdigital.com`.
- The API (Node + MongoDB) is on `navalam.onrender.com`. It is working: `/api/posts` there returns 6 stories, 2 pages.

`.env.production` already had `VITE_API_URL=https://navalam.onrender.com`, but no code ever read it. The site kept calling `/api/...` on its own domain. On staging those requests got the website's HTML page back, not data.
- **Home blog pagination:** the story request failed quietly, so the section kept its 4 placeholder cards and had no pages to show.
- **Admin login loading forever:** the "am I signed in?" check got HTML back with a 200 status. The old code treated that as success with no user, so the dashboard skeleton waited forever. Signing in failed the same way.

It works locally because the Vite dev server (and `npm start`) runs the API on the same address.

Also: when I fetched staging, its page title was still "Nalvalam Foundation", the old spelling. That suggests staging still serves an older `index.html`, or one held in a cache. Replace the whole folder when you upload (see below).

**The fix (in code):**
- All API calls now go through `src/lib/api.js`. When `VITE_API_URL` points to another domain, requests go there, with CORS and the session token handled for you. Uploaded images (`/uploads/...`) load from the API domain.
- **Local behaviour is unchanged.** On `localhost` / `127.0.0.1` the site always uses its own server, even if `.env.production` sets an address.
- Every request has a timeout. A reply that is not JSON now counts as an error, not as success, so no loader can spin forever. If the admin cannot reach the API, it says so and offers **Try again** and **Go to sign in**.
- The server now also serves `/uploads` from `public/uploads`. Before this, images uploaded after a build were not served under `npm start`.

## 2. Your `seed.js` change (`{ updatePipeline: true }`)

It did **not** cause the staging issues. It is **required**. The project uses Mongoose **9.11.2**, and Mongoose 9 refuses an array (pipeline) update unless `updatePipeline: true` is set. It throws "Cannot pass an array to query updates unless the `updatePipeline` option is set." That code runs on every server start, so without the flag the server would not start at all. Your change is included in this zip, in `server/src/services/seed.js`.

## 3. What you need to do on staging

### Option A (recommended): keep the API on Render and the site on wildwebdigital.com
1. **Render (API):** deploy this round 10 code to the Render service. Under Environment, add:
   `CORS_ORIGINS=https://navalam.wildwebdigital.com`
   (comma-separate more addresses if needed, for example the `www.` version.) Then redeploy.
2. **Build the site:** `.env.production` already contains `VITE_API_URL=https://navalam.onrender.com`. Run `npm ci` and `npm run build`.
3. **Upload:** **delete** the old files on staging first, then upload the whole contents of `dist/`, including the hidden `.htaccess` file. `.htaccess` sends every page (such as `/admin/login`) to `index.html` and stops browsers caching an old `index.html`. On Nginx, use `try_files $uri /index.html;` instead.
4. Open the site in a private window. The home "Latest News and Blogs" section should show the pager (1, 2). Admin sign-in should open.

Notes for Option A:
- Render's free plan sleeps when idle. The first request after a pause can take 30 to 60 seconds. Loaders now show during that time, and a "taking too long, try again" message appears after 45 seconds.
- Render's free plan has **no permanent disk**. Images and videos uploaded in the admin are lost on each redeploy or restart. For real use, add a Render persistent disk mounted at `public/uploads`, or use Option B.
- Admin sign-in works across the two domains in all browsers. The session also goes as a token, because Safari blocks cross-site cookies.

### Option B: run everything on one server
If the staging host can run Node (for example cPanel → "Setup Node.js App"), run `npm start` there with the same `.env` (`MONGO_URI`, Razorpay keys). The site and the API then share one domain. Empty `VITE_API_URL` in `.env.production` before building. Option B needs no CORS setup.

## 4. Loaders
- Home blog section: skeleton cards on first load, and a spinner over the cards when changing page.
- Blog page: a spinner over the list while a page loads.
- Story, cause and donation thank-you pages: a branded loader until the data arrives.
- Contact, newsletter, volunteer/partner/CSR/trustee, in-kind and one-time donation buttons: a spinner while sending.
- Admin: a branded loader while the dashboard opens, spinner placeholders in lists, a spinner on Sign in, and "Preparing CSV…" on Export CSV.

## 5. Transparency and Trust buttons (home)
| Card | Button |
|---|---|
| Every Rupee Makes a Difference | Make an Impact |
| Honesty in Every Action | Support Now |
| Impact You Can Trust | Change Lives |
| Your Trust, Our Responsibility | Give Hope |
| Giving with Complete Confidence | Give Today |
| Communities Served | Explore Our Causes (unchanged) |

All of them still go to the Donate page.

## 6. Dynamic menus (Admin → Menus)
Built to match the reference:
- Create a menu, select a menu, and add items under a chosen parent ("Add location").
- Pick pages from a searchable list. The list includes every site page plus live causes and blog posts.
- Add custom links (a path or `https://…`, opened in the same or a new tab).
- In the structure: move up or down, indent, outdent, delete (with a confirmation), expand or collapse, and a count of sub-items.
- Edit the menu name and slug, then Save Menu or Delete Menu. Unsaved changes are flagged.

**Slugs the website reads:**
- `primary` (or `primary-menu`): the header. Level 1 is the top links. Level 2 is a link, or a column heading when it has its own sub-items. Level 3 is the links in a column. Three or more columns show as the wide "mega" dropdown, like Our Causes. "Highlight this column" gives a column the green look of "All Causes".
- `footer`: the footer columns. Level 1 is the column title, level 2 is its links.
- `footer-legal`: the links in the bottom bar (Privacy Policy and the others).

**Safety:**
- On first start, the server copies the current header, footer and bottom links into these three menus, so the site looks exactly the same.
- If a menu is empty or deleted, or the API cannot be reached, the site shows the built-in links.
- Links are checked: `javascript:` and other unsafe links are refused. Menus go at most 3 levels deep.
- Every change is recorded in Audit. Super admins can open Menus. Other teammates need the new "Menus" access ticked under Team.

## 7. Bank Transfer Details page
- The boxed logo strip is removed.
- The email/receipts block and the two icon items are replaced by an "After you transfer" section: three numbered step cards (Make a direct transfer, Email your reference, Receive a written record) and a clear Refunds note.
- The bank details card, Copy buttons, "Who you are giving to" panel and newsletter are unchanged.

## Testing done
- `npx vite build` passes. `npx eslint .` shows 0 errors, with the same single warning as before (`admin/feedback.jsx`).
- Tested in headless Chrome against a mock API:
  - Same domain: the menu comes from the API, the home pager appears, and uploads load.
  - Split domains (CORS): the same, plus uploads load from the API domain.
  - API missing (like staging today): the built-in menu and placeholder cards show, and nothing spins forever.
- Unit checks passed: menu cleaning (unsafe links refused, depth limit), the indent/outdent/move logic, and CORS headers (allowed origin, refused origin, no origin).
- Not tested here: a live MongoDB. The cloud sandbox cannot download mongod. Please do a quick local run (`npm run dev`) and open Admin → Menus once to confirm the seeded menus.

## Files changed
- .env.example
- .env.production
- public/.htaccess (new)
- server/src/app.js
- server/src/config/env.js
- server/src/controllers/authController.js
- server/src/controllers/menuController.js (new)
- server/src/middleware/auth.js
- server/src/middleware/cors.js (new)
- server/src/models/index.js
- server/src/permissions.js
- server/src/routes/api.js
- server/src/services/menus.js (new)
- server/src/services/seed.js
- src/admin/AdminApp.jsx
- src/admin/CausesAdmin.jsx
- src/admin/LeadsAdmin.jsx
- src/admin/MenusAdmin.jsx (new)
- src/admin/OfficeAdmin.jsx
- src/admin/PostsAdmin.jsx
- src/admin/admin.css
- src/admin/menuTree.js (new)
- src/admin/ui.jsx
- src/components/layout/SiteHeader.jsx
- src/components/sections/BlogsSection.jsx
- src/components/sections/Footer.jsx
- src/components/sections/NewsletterSection.jsx
- src/components/sections/TrustSection.jsx
- src/components/sections/blog/BlogPage.jsx
- src/components/sections/contact/ContactPage.jsx
- src/components/sections/donation/BankDetailsPage.jsx
- src/components/sections/donation/DemoCheckoutModal.jsx
- src/components/sections/donation/DonationFormParts.jsx
- src/components/sections/donation/InKindSupportPage.jsx
- src/components/sections/donation/OneTimeDonationPage.jsx
- src/components/sections/get-involved/InvolvementDetailPage.jsx
- src/components/sections/impact-news/ImpactNewsPage.jsx
- src/components/sections/programs/ProgramsPage.jsx
- src/components/ui/Image.jsx
- src/components/ui/Loader.jsx (new)
- src/index.css
- src/lib/api.js
- src/lib/defaultMenus.js (new)
- src/lib/menus.js (new)
- src/lib/newsletter.js
- src/lib/siteSettings.js
- src/pages/BlogArticlePage.jsx
- src/pages/CauseDetailPage.jsx
- src/pages/DonationThankYouPage.jsx
- src/services/payments.js
