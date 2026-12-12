# Development Progress Log

## Session: 2026-12-12 (Phase 2: Complete Website Redesign — v4.2)

### Objective
Extend the approved **Modern Indie Studio — Minimal, Elegant, Artistic** permanent dark design system from `index.html` across all remaining public-facing HTML pages while strictly excluding `/apps/` and keeping `Apps` and `Press Kit` links out of shared navigation.

### Pages Redesigned & Files Modified
- **Design System & Engine**:
  - `css/style.css`: Added Phase 2 editorial components (`.inner-editorial-hero`, `.game-dossier-hero`, `.dossier-spec-list` / `.dossier-spec-row`, `.screenshot-frame` / `.is-lead`, `.editorial-form-label`, `.stream-spotlight`, `.review-quote-card`, `.error-canvas` / `.error-panel`).
  - `js/main.js` (`CACHE_V = '4.2.0'`): Updated `#dynamic-games-list` on `games.html` to render alternating `7/5` and `5/7` artwork-led game showcases (`buildHomeGameShowcase`), updated `#dynamic-apps-list` on `apps.html` to render `.app-catalog-row`, refined `buildProjectCard()` dividers/buttons, and updated `renderProjectDetail()` / `renderProjectNotFound()` for the `1+2` asymmetric screenshot gallery and dossier layout.
- **Public Pages**:
  - `games.html`: Editorial hero, alternating artwork-led game showcases (`#dynamic-games-list`), and Closed Beta Discord band.
  - `game.html` + synced root legacy title pages (`shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`): Immersive `.game-dossier-hero`, 8/4 editorial split with Highlights, `16:9` YouTube trailer facade, asymmetric `1+2` Screenshots gallery, and Specifications dossier sidebar.
  - `review.html`: Editorial hero, preserved `.project-tabs` (`All Projects`, `Games`, `Apps`) with `role="tab"`, `aria-selected`, ArrowLeft/ArrowRight keyboard nav, and `#games`/`#apps` hash filtering, plus a Closed Beta Playtester Feedback section.
  - `streams.html`: Featured Devlog spotlight (`.stream-spotlight` 7/5 split), 4-item Video Archive using `16:9` `.yt-facade` embeds, and Creator Program / Discord sidebar linking to `contact.html`.
  - `contact.html`: 5/7 split with hairline-separated Direct Channels and accessible Inquiry Form with visible `.editorial-form-label`s and preserved `mailto:` + status feedback.
  - `press.html`: Aligned with `.inner-editorial-hero`, `.dossier-spec-list` Fact Sheet, PNG logo download, and `form[data-studio-form="press"]` (URL and functionality preserved; no nav links added).
  - `apps.html`: Aligned with `.inner-editorial-hero` and `.app-catalog-list` (URL and `apps/index.html` link preserved; no nav links added).
  - `404.html`: Branded obsidian `.error-canvas` + `.error-panel` with root-relative `/...` navigation links.
- **Untouched**: All files inside `/apps/` (not opened, edited, renamed, moved, deleted, or reformatted).

### Verification
- **Static Validation (`verify_phase2.py`)**: Passed — 13 public pages checked, 4 `projects.json` entries validated, 0 broken local paths/assets, 0 `apps.html`/`press.html`/`Press Kit` leaks in shared header/footer/JS/public pages.
- **External Skill Validator (`validate_site.py`)**: Blocked in sandbox with `[Errno 13] Permission denied` reading external skill directory.
- **XAMPP Browser Verification (`http://127.0.0.1/`)**: Not completed in-session because Chrome remote debugging was unavailable (`DevToolsActivePort` missing at `C:\Users\Singh\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`).

### Git Status
- Branch `main` at commit `db62e14`; uncommitted local changes only (not committed, not pushed, not deployed).

---

## Session: 2026-12-12 (Remove Apps & Press Kit Navigation Links — v4.2)

### Objective
Remove visible Apps and Press Kit navigation and promotional links across the main Ekdant Studio website while strictly preserving `/apps/`, `press.html`, `apps.html`, `projects.json`, public URLs, and legal/compliance files.

### Changes Implemented
- **`components/header.html`**: Removed `Apps` (`apps.html`) and `Press Kit` (`press.html`) from the shared desktop/mobile navbar (`Studio`, `Games`, `Streams`, `Contact` retained).
- **`components/footer.html`**: Removed `Utility Apps` (`apps.html`) from `Portfolio` and `Press Kit` (`press.html`) from `Media & Dev` (retained `Compliance & Legal` links including `apps/index.html` and privacy/AdMob compliance links).
- **`games.html`**: Removed the `Request Press Key` (`press.html`) promotional button from the Early Access band.
- **`streams.html`**: Replaced the `Request Media Keys` (`press.html`) CTA in the Creator Key Requests sidebar card with `Contact Studio` (`contact.html`).
- **`js/main.js`**: Removed the `Browse Apps` (`apps.html`) fallback button in `renderProjectDetail()` and the unused `apps.html` active-nav check.

### Verification
- `git grep -n -i -E "apps\.html|press\.html|press kit|presskit" -- "*.html" "*.js" ":!apps/**" ":!apps.html" ":!press.html"`: Returned 0 matches across all public-facing HTML and JS files.
- `validate_site.py`: Passed with `0` structural/asset errors (only expected launch placeholder warnings for `jNQXAC9IVRw` and generic store URLs).
- `/apps/` directory: Zero files opened for editing or modified in this session.

---

## Session: 2026-12-12 (Homepage Dark-Only Refinement — v4.1)

### Objective
Refine the Modern Indie Studio homepage (`index.html`, `css/style.css`, `js/main.js`, `components/header.html`) to enforce a permanent dark visual theme, restore hero artwork visibility, convert bright sections to layered dark charcoal, and remove Apps/Press Kit promotional sections from the homepage while keeping all public URLs and legal documents intact.

### Changes Implemented
- **Permanent Dark Theme**:
  - Removed `#theme-toggle-btn` from `components/header.html` (kept all navigation links intact).
  - Removed `getStoredTheme()`, `updateThemeToggleButton()`, `applyTheme()`, `initThemeToggle()`, and `studio_theme` `localStorage` logic from `js/main.js`.
  - Removed `html[data-theme="light"]` overrides and `.header-theme-toggle` rules from `css/style.css` and `css/legal.css`.
  - Updated `<meta name="color-scheme" content="dark">` and removed the inline `studio_theme` `<script>` from `<head>` across all 25 HTML pages (legal `<body>` markup verified 100% byte-identical).
- **Hero Artwork Visibility (`css/style.css`)**:
  - Replaced double-stacked heavy black scrims in `.indie-hero::before` with a balanced directional/radial scrim so `img/recent-game/3.jpg` is clearly recognizable while keeping text and CTAs legible.
  - Added subtle translucent backdrop to `.indie-hero-note` and tuned mobile framing (`background-position: 72% 22%` at `max-width: 767.98px`).
- **Homepage Composition & Dark Surfaces (`index.html`, `css/style.css`)**:
  - Removed the Utility Apps promotional section (`#dynamic-home-apps`) and Press Kit promotional CTAs/copy from `index.html` (preserving `apps.html`, `apps/index.html`, `press.html`, and all legal URLs).
  - Converted `.editorial-contrast-band` from warm off-white (`#f4f1ea`) to layered dark charcoal (`#13151c` section, `#191c25` `.craft-pillar` cards, subtle `rgba(255,255,255,0.09)` borders).
  - Fixed `.ratio > .yt-facade { position: absolute; inset: 0; }` in `css/style.css` so YouTube teaser thumbnails fit cleanly inside their `16:9` frames without overlapping card titles.

### Verification
- `validate_site.py`: Passed with `0` structural/asset errors (only expected launch placeholder warnings for `jNQXAC9IVRw` and generic store URLs).
- `git diff` body check: Verified all 10 `/apps/*/` legal HTML `<body>` sections, `.md` files, and `app-ads.txt` files are completely untouched.
- **XAMPP Visual Verification (`http://127.0.0.1/index.html`)**:
  - Desktop (`1440×900`): `scrollWidth <= innerWidth` (0 overflow), `themeBtn: false`, `homeApps: false`, `homeGamesCount: 2`, dark background `rgb(11, 12, 16)`.
  - Mobile (`390×844` with `mobile: true`): `scrollWidth: 390`, `innerWidth: 390` (0 overflow), hero artwork and stacked sections verified.
  - Screenshots saved in conversation artifacts and presented for owner approval.

---

## Session: 2026-12-12 (Modern Indie Studio Visual Redesign — v4.0)

### Objective
Revise the homepage (`index.html`, `css/style.css`, `js/main.js`) to embody **Design Direction B — Modern Indie Studio (Minimal, Elegant, Artistic)** and visually verify via XAMPP before proceeding to remaining pages.

### Homepage Redesign Changes
- **Artwork-Led Editorial Hero (`index.html`, `css/style.css`)**: Replaced the two-column corporate hero, close-up character crop (`img/slider-1.jpg`), and 4-column SaaS stats bar with a full-bleed atmospheric backdrop (`img/recent-game/3.jpg`), directional editorial scrim, lower-third anchored studio intro, and a restrained `Now in Closed Beta` dossier callout.
- **Games as Visual Centerpiece (`js/main.js`)**: Added `buildHomeGameShowcase(p, idx)` so `#dynamic-home-games` renders alternating `7/5` and `5/7` asymmetric artwork-led game showcases instead of repetitive cards.
- **Curated Utility Apps Collection (`js/main.js`)**: Added `buildHomeAppRow(p)` so `#dynamic-home-apps` renders a minimal horizontal catalog list rather than a product dashboard.
- **Studio Introduction**: Warm off-white (`#f4f1ea`) editorial split with three quiet craft pillars.
- **Mobile Flex Overflow Fix (`css/style.css`)**: Added `min-width: 0` on `.news-ticker` and `max-width: 100%` on `.latest-news-section`.

### Visual Verification via XAMPP (`http://127.0.0.1/index.html`)
- Captured headless Chrome screenshots (`desktop.png` at `1440×900`, `desktop_full.png` at `1440×3400`, `mobile_520.png` at `520×844`).
- Note: On Windows, Chrome `--headless=new` enforces a ~500px minimum OS window width, so `--window-size=390,844` cropped the 500px layout at 390px; at `520×844` (mobile breakpoint), the header, ticker, hero, and sections fit cleanly with zero horizontal overflow. True `320px–390px` mobile device/DevTools emulation remains to be confirmed by the owner.
- **Status**: Awaiting owner approval of the revised homepage before redesigning remaining pages.

### Design Decisions & Architecture
- **Color System (`css/style.css` v4.0, `css/legal.css` v4.0)**: Replaced neon cyan/crimson/amber gaming template accents with obsidian (`#0b0c10`), charcoal (`#13151c`), warm off-white (`#f4f1ea` / `#f6f4ef`), refined Ekdant amber (`#e89b2d` / `#b86b09`), muted slate blue (`#7fa1c3`), and sage (`#7ea886`).
- **Typography**: Switched from `Orbitron` + `Inter` to `Space Grotesk` (display) + `Plus Jakarta Sans` (body) + monospace eyebrows/metadata.
- **Homepage (`index.html`)**: Removed Owl Carousel (`css/owl.carousel.css` / `js/owl.carousel.min.js`) and replaced it with an asymmetric editorial hero, studio metrics strip, featured game spotlight (`Shadow Run: Retro Arcade`), dynamic games & apps portfolios, a warm off-white Studio Philosophy contrast band, `yt-facade` video highlights, and Discord/Creator community callouts.
- **Components & Pages**: Introduced `.studio-breadcrumb`, `.section-header`, `.editorial-eyebrow`, `.featured-spotlight`, `.craft-pillar`, and refined `.studio-card` / `.project-thumb-wrap` cards in `js/main.js` (`CACHE_V = '4.0.0'`).

### Files Modified (20 files)
- **Design System & Engine**: `css/style.css`, `css/legal.css`, `js/main.js`, `components/header.html`, `components/footer.html`
- **Public Pages**: `index.html`, `games.html`, `apps.html`, `game.html`, `review.html`, `press.html`, `streams.html`, `contact.html`, `404.html`, `apps/index.html`, `apps/zenwave/index.html`
- **Synced Legacy Pages**: `shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`
- **Untouched**: All 10 `/apps/` legal HTML files (`apps/abc-app/*`, `apps/fruitopia/*`, `apps/mystudio-app/*`, `apps/pdf-reader/*`), all `.md` files, and all `app-ads.txt` files (verified via `git diff`).

### Tests Executed
- `verify_redesign.py`: 0 broken local links/assets across all 27 page HTML files, `projects.json` (4 entries), and `sitemap.xml` (24 URLs).
- `git diff --name-only apps/abc-app apps/fruitopia apps/mystudio-app apps/pdf-reader app-ads.txt`: empty (100% preserved).

### Tests Not Executed (Environment Limitations)
- **Live Browser & XAMPP Visual Verification**: Browser subagent could not connect to Chrome (`DevToolsActivePort` missing / remote debugging not enabled), and `validate_site.py` hit `[Errno 13] Permission denied` in sandbox. Desktop and mobile viewport checks (`320px`, `375px`, `390px`, `430px`, tablet, desktop) via `http://127.0.0.1/index.html` remain pending.

### Git Status
- Branch `main` at commit `db62e14` (`v2`); 20 modified files, uncommitted, not pushed.

---

## Session: 2026-12-11 (Production Readiness Audit & Fix Session)

### Objective
Resolve confirmed P0/P1 production-readiness failures from the Production Readiness Audit Report while preserving all `/apps/` legal text, `.md` files, `app-ads.txt`, and public URLs.

### Work Completed
- **P0 — `404.html` Nested-Route Fix**: Switched asset and navigation links to root-relative paths (`/img/favicon.ico`, `/css/style.css?v=3.0`, `/index.html`, `/games.html`), added `<meta name="description">`, and added `id="main-content"` to `<main>`.
- **P0 — Light-Mode WCAG 2.1 AA Contrast Fix (`css/style.css`)**: Added `html[data-theme="light"]` overrides for `.text-warning` (`#92400e`, ~7.02:1 on white) and `.text-info` (`#0f766e`, ~5.55:1 on white), while preserving bright `#ffb320` / `#38bdf8` inside dark-scrim sections (`.footer-top-section`, `.hero-slider`, `.page-info-section`) and mapping `.text-secondary` to `var(--text-secondary)`.
- **Functional & Accessibility Fixes**:
  - Added `window.renderProjectNotFound(reqId)` in `js/main.js` so `game.html` renders a clean fallback state with catalog links when `?id=` is missing or invalid.
  - Added `role="tab"`, dynamic `aria-selected`, and ArrowLeft/ArrowRight keyboard navigation to `.project-tabs` in `review.html`.
- **SEO & Sitemap Updates**:
  - Added missing `twitter:card` metadata across 9 root pages, `apps/index.html`, and `apps/zenwave/index.html` (plus `canonical` on `apps/zenwave/index.html`).
  - Added `<meta name="description">`, `<link rel="canonical">`, Open Graph, and Twitter tags strictly inside `<head>` of all 10 `/apps/` legal HTML pages (`<body>` verified byte-identical).
  - Expanded `sitemap.xml` from 13 to 24 URLs to cover `apps/zenwave/index.html` and all 10 `/apps/` legal pages.
- **Asset Review**: Inventoried 24 unreferenced legacy assets totaling 3,721.5 KB (~3.63 MB); none deleted pending owner approval.

### Files Modified
- `404.html`, `css/style.css`, `js/main.js`, `review.html`, `sitemap.xml`
- `contact.html`, `press.html`, `streams.html`, `game.html`, `shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`, `apps/index.html`, `apps/zenwave/index.html`
- `<head>` only (body byte-identical): `apps/abc-app/privacy.html`, `apps/abc-app/terms.html`, `apps/fruitopia/privacy-policy.html`, `apps/fruitopia/terms.html`, `apps/fruitopia/data-deletion.html`, `apps/fruitopia/license.html`, `apps/mystudio-app/privacy.html`, `apps/mystudio-app/terms.html`, `apps/pdf-reader/privacy.html`, `apps/pdf-reader/terms.html`
- **Untouched**: All `app-ads.txt` files and `apps/pdf-reader/*.md` files (verified via `git diff`).

### Tests Executed
- `audit_site.py` (post-edit): 0 broken local links/assets across 29 HTML files; 0 SEO/social meta issues; 24/24 `sitemap.xml` URLs valid; 0 accessibility issues on all 27 active HTML pages.
- `git diff` check: confirmed `app-ads.txt`, `apps/mystudio-app/app-ads.txt`, `apps/pdf-reader/app-ads.txt`, and `apps/pdf-reader/*.md` are completely untouched.

### Tests Not Executed (Environment Limitations)
- `validate_site.py` and `verify_site.py`: Blocked in sandbox with `[Errno 13] Permission denied` (paths outside workspace).
- Live local HTTP smoke test (`WinError 10013` on loopback client sockets), headless Chromium/Playwright launch (hung in sandbox), responsive viewport checks, cross-browser tests (Chrome/Firefox/Safari/Edge), and Lighthouse audits (Performance/Accessibility/Best Practices/SEO, LCP/CLS/INP).

### Remaining Issues
- `[!]` Owner approval still required for `apps/pdf-reader/privacy.html` & `terms.html` ("MyStudio App" reference) and email mismatch (`support@ekdantstudio.com` vs `ekdant.studio@gmail.com`).
- `[ ]` Placeholder YouTube IDs (`jNQXAC9IVRw`) and generic Play Store / Steam URLs remain until real store listings are ready.
- `[ ]` Live browser, mobile viewport, and Lighthouse verification pending outside the sandbox before production push.

### Git Status
- Branch `main` at commit `196cfa0`; 30 modified files, 4 untracked files (`.nojekyll`, `css/legal.css`, `PROJECT_HANDOFF.md`, `PROGRESS_LOG.md`) — uncommitted, not pushed.

---

## Session: 2026-12-11

### Objective
Audit and modernize the Ekdant Studio website (`ekdantstudio.github.io`) into a responsive, accessible, high-performance indie game studio site while strictly preserving `/apps/` directory structure, public URLs, `app-ads.txt`, Markdown files, and verbatim legal text, and establish cross-session handoff documentation.

### Starting State
- Branch `main` at commit `196cfa0` (`Update privacy-policy.html`).
- Site used a 1,929-line `css/style.css` mixing legacy Colorlib template rules with `!important` overrides, removed keyboard focus outlines, and broke light-mode contrast on dark overlays.
- `js/main.js` (v1.9.0) hardcoded `const rel = ''`, causing `components/header.html` and `footer.html` fetches to 404 from `/apps/` subdirectories.
- `review.html` hash filtering ran before `projects.json` loaded and referenced missing `#nav-games` / `#nav-apps` IDs.
- Legacy pages (`shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`) referenced missing `img/google-play-badge.png` and stale CSS/JS versions.
- `contact.html` and `press.html` forms had no `action` or JS submit handler; `index.html` and `streams.html` loaded 6 eager YouTube iframes; `.nojekyll` was missing.

### Work Completed
- Created a baseline SHA-256 and text-block snapshot of all 16 files in `apps/`.
- Replaced `css/style.css` with a clean v3.0 dark-first design system, scoped light mode, `clamp()` typography, pure-CSS announcement ticker, `:focus-visible` outlines, and `prefers-reduced-motion` support.
- Created `css/legal.css` for distraction-free, dark/light-compatible `/apps/` legal pages with sibling document navigation.
- Upgraded `js/main.js` (v3.0.0) with dynamic `resolveRootPrefix()`, non-blocking preloader reveal, semantic `<img loading="lazy">` project cards, Steam Coming Soon/Wishlist handling, `.yt-facade` click-to-play embeds, and `mailto:` form handling.
- Updated `components/header.html` and `components/footer.html` with skip link, `aria-label`s, `rel="noopener noreferrer"`, and Developer & Legal Hub links.
- Modernized all root pages (`index.html`, `games.html`, `apps.html`, `game.html`, `review.html`, `press.html`, `streams.html`, `contact.html`, `404.html`), synced the 4 legacy project pages to `game.html`, added `.nojekyll`, and updated `sitemap.xml`.
- Modernized presentation of `apps/index.html`, `apps/zenwave/index.html`, and all 10 `/apps/` legal HTML pages (`abc-app`, `fruitopia`, `mystudio-app`, `pdf-reader`) without altering any legal wording.
- Created `PROJECT_HANDOFF.md` and `PROGRESS_LOG.md` at the repository root.

### Files Modified
- **Created**: `.nojekyll`, `css/legal.css`, `PROJECT_HANDOFF.md`, `PROGRESS_LOG.md`.
- **Modified**: `css/style.css`, `js/main.js`, `components/header.html`, `components/footer.html`, `index.html`, `games.html`, `apps.html`, `game.html`, `review.html`, `press.html`, `streams.html`, `contact.html`, `404.html`, `shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`, `sitemap.xml`, `apps/index.html`, `apps/zenwave/index.html`, `apps/abc-app/privacy.html`, `apps/abc-app/terms.html`, `apps/mystudio-app/privacy.html`, `apps/mystudio-app/terms.html`, `apps/pdf-reader/privacy.html`, `apps/pdf-reader/terms.html`, `apps/fruitopia/privacy-policy.html`, `apps/fruitopia/terms.html`, `apps/fruitopia/data-deletion.html`, `apps/fruitopia/license.html`.
- **Untouched**: All `app-ads.txt` files and `apps/pdf-reader/*.md` files.

### Bugs Fixed
- Fixed nested `/apps/` component and asset resolution (`resolveRootPrefix()` in `js/main.js`, `../../` paths in `apps/zenwave/index.html`).
- Fixed `review.html` hash/tab filtering timing race via `window.applyProjectHashFilter()`.
- Removed broken `img/google-play-badge.png` and Wikimedia SVG dependency.
- Fixed non-submitting forms on `contact.html` and `press.html`, and aligned `contact.html` Discord text to `discord.gg/K7feFtvbF`.

### Tests Executed
- Ran automated verification script (`verify_site.py` in conversation scratch directory) after all edits:
  - Legal text 100% preserved across all 10 legal HTML files.
  - SHA-256 unchanged on all `.md` and `app-ads.txt` files.
  - 0 broken local `href`/`src`/`data-setbg` links across all HTML files.
  - All 4 `projects.json` image sets valid; all 37 public routes/files verified on disk.

### Tests Not Executed
- Live local HTTP server probe failed in sandbox with `WinError 10013` (socket permission restriction).
- `validate_site.py` failed in sandbox with `[Errno 13] Permission denied` accessing the external skill path.
- Interactive desktop/mobile browser testing and post-push GitHub Pages verification were not performed.

### Issues Discovered
- `apps/pdf-reader/privacy.html` (and `terms.html`) references "MyStudio App" instead of "PDF Reader" (flagged, preserved verbatim).
- Support email differs between `contact.html` / `press.html` (`support@ekdantstudio.com`) and `apps/fruitopia/*` (`ekdant.studio@gmail.com`) (flagged, preserved verbatim).
- Six legacy files under `apps/` had Windows `ReadOnly` attribute set (cleared only on the 6 HTML files).

### Decisions Made
- Separated `css/legal.css` from `css/style.css` so legal documents stay clean and readable without gaming animations.
- Used click-to-play YouTube facades (`.yt-facade`) and pure-CSS marquee instead of eager iframes and `jquery.marquee.min.js`.

### Pending Tasks
- `[ ]` **P0**: Commit and push changes to `main`, then verify live rendering in desktop and mobile browsers.
- `[!]` **P1**: Obtain owner decision on PDF Reader privacy policy wording and support email consistency.
- `[ ]` **P2**: Replace placeholder YouTube IDs (`jNQXAC9IVRw`) and generic Play Store / Steam URLs when real titles launch.
- `[ ]` **P3**: Optional cleanup of unused legacy template/vendor files (`css/bootstrap.min.css`, `js/bootstrap.min.js`, `css/animate.css`, `sass/style.scss`, `img/tournament/3DLayer.obj`, unrelated PDF in `fonts/`).

### Git Status
- Branch: `main`
- Latest commit: `196cfa0` (`Update privacy-policy.html`)
- Working tree: 31 modified files, 4 untracked files (`.nojekyll`, `css/legal.css`, `PROJECT_HANDOFF.md`, `PROGRESS_LOG.md`) — uncommitted, not pushed.

### Next Session Instructions
1. Read `PROJECT_HANDOFF.md` and this `PROGRESS_LOG.md` entry completely.
2. Run `git status` to confirm working tree state.
3. Ask the owner whether to commit/push now or first resolve the two flagged legal discrepancies (`apps/pdf-reader/privacy.html` app name and `support@ekdantstudio.com` vs `ekdant.studio@gmail.com`).
4. Run `python -m http.server 8080` and `validate_site.py` outside the sandbox to complete live browser and validator verification.
