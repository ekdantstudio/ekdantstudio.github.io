# Ekdant Studio Website (`ekdantstudio.github.io`) — Project Handoff

> **Last Updated**: 2026-12-12
> **Mandatory Rule**: Read this entire document and the latest entry in `PROGRESS_LOG.md` at the start of every AI coding session before modifying any file.

---

## 1. Project Overview

- **Project Name**: Ekdant Studio Website
- **Purpose**: Official studio portfolio, game/app showcase, press kit, beta-testing portal, and Google Play / Steam legal & compliance hub for Ekdant Studio.
- **Repository**: `ekdantstudio.github.io` (GitHub Pages static site)
- **Live URL**: `https://ekdantstudio.github.io/`
- **Hosting Platform**: GitHub Pages (static root deployment with `.nojekyll`, no build pipeline or backend server).
- **Technology Stack**:
  - HTML5, CSS3 (`css/style.css` v4.0, `css/legal.css` v4.0)
  - Bootstrap 5.3.3 (via `cdn.jsdelivr.net`), Font Awesome 4.x (`css/font-awesome.min.css`), jQuery 3.2.1 (`js/jquery-3.2.1.min.js`)
  - Google Fonts (`Space Grotesk` and `Plus Jakarta Sans`)
  - Vanilla ES6+ / jQuery runtime engine (`js/main.js` v4.0.0)
- **Design Direction**: **B — Modern Indie Studio (Dark-Only)** (`#0b0c10` obsidian base, `#13151c` charcoal surface, `#191c25` elevated cards, `#f3f2ee` warm white / `#a8adb8` muted gray text, `#e89b2d` refined amber, `#7fa1c3` muted slate blue, `#7ea886` sage) with `Space Grotesk` + `Plus Jakarta Sans` typography, asymmetric editorial hero, subtle `prefers-reduced-motion`-safe reveals, and dark-only `css/legal.css` for `/apps/` legal pages.
- **Project Goals**:
  1. Showcase upcoming Android (Google Play) and PC (Steam) titles cleanly across desktop, tablet, and mobile viewports.
  2. Maintain 100% intact legal/compliance URLs and verbatim legal text under `/apps/` for Google Play Console verification and AdMob `app-ads.txt`.
  3. Replace remaining placeholder media/store links once real game builds, trailers, and store listings are published.

---

## 2. Architecture & Directory Structure

### Root HTML Pages
- `index.html` — Main studio landing page (Owl Carousel hero slider, feature cards, featured games/apps from `projects.json`, beta-testing section, YouTube facade media highlights).
- `games.html` — Mobile & PC games catalog (`#dynamic-games-list`).
- `apps.html` — Android utility apps catalog (`#dynamic-apps-list`) + link to `/apps/index.html`.
- `game.html` — Dynamic project detail page (`game.html?id=<id>`), populated by `window.renderProjectDetail(proj)` in `js/main.js`.
- `review.html` — Full filterable project directory (`#dynamic-project-list`) with category tabs (`All`, `Games`, `Apps`) and URL hash filtering (`#games`, `#apps`).
- `press.html` — Press Kit & Media Room (studio overview, featured project cards, fact sheet, logo download, press key request form).
- `streams.html` — YouTube & Streams showcase with click-to-play YouTube facades and creator program sidebar.
- `contact.html` — Studio contact info and static-site contact form.
- `404.html` — Branded 404 page ("LEVEL NOT FOUND").
- Legacy Project URLs (preserved and synced to `game.html` structure): `shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`.
- Legacy Reference Templates (unmodified): `game-template.html`, `app-template.html`.

### CSS Architecture
- `css/style.css` (v3.0) — Main studio design system, CSS custom properties for dark/light themes, scoped dark scrims for hero/banner text contrast, sticky glassmorphic header, pure-CSS announcement ticker, project cards, `.yt-facade`, forms, footer, `:focus-visible` outlines, and `prefers-reduced-motion` rules.
- `css/legal.css` (v3.0) — Dedicated legal documentation stylesheet (`body.legal-page`, `.legal-shell`, `.legal-card`, `.legal-topbar`, `.legal-sibling-nav`) independent of gaming animations, supporting both dark and light themes.
- Vendor CSS: `css/font-awesome.min.css`, `css/owl.carousel.css` (used on `index.html`), plus legacy `css/bootstrap.min.css`, `css/animate.css`, `sass/style.scss` (retained on disk, no longer loaded by modernized pages).

### JavaScript Architecture (`js/main.js` v3.0.0)
- `resolveRootPrefix()` — Inspects `document.currentScript` / `script[src*="js/main.js"]` to compute the relative prefix (`""`, `"../"`, `"../../"`) dynamically for root and nested `/apps/` pages.
- `resolveUrl(url)` — Prepends `rel` to local paths while leaving external/protocol/hash URLs untouched.
- `initThemeToggle()`, `applyTheme(theme)`, `getStoredTheme()` — Removed in v4.1 (site uses a permanent dark visual theme).
- `loadComponents()` — Fetches `components/header.html` and `components/footer.html` in parallel, rewrites relative `href`/`src` attributes via `resolveUrl()`, and sets active nav state.
- `loadData()` — Fetches `announcements.txt` and `projects.json` in parallel; populates the announcement ticker, updates Discord/YouTube links, renders project cards (`buildProjectCard()`), calls `window.applyProjectHashFilter()` if defined, and invokes `window.renderProjectDetail(proj)` on detail pages.
- `buildSteamButton(steamUrl)` & `isGenericSteamUrl(url)` — Shows "Steam: Coming Soon" when `steam` is generic `https://store.steampowered.com`, "Wishlist" for specific Steam URLs, or hides the button when `steam` is empty (`""`).
- `initYouTubeFacades()` — Replaces `.yt-facade[data-yt-id]` click with a `youtube-nocookie.com` iframe on demand.
- `initStudioForms()` — Handles `form[data-studio-form="contact"|"press"]` by opening a pre-filled `mailto:support@ekdantstudio.com` draft and rendering an accessible inline status message with Discord fallback.

### Shared Components & Data
- `components/header.html` — Skip link, sticky navbar (`Studio`, `Games`, `Streams`, `Contact`), social links (`rel="noopener noreferrer"` + `aria-label`), and announcement ticker shell.
- `components/footer.html` — Studio summary, Developer & Legal Hub link, Discord/Google Play CTAs, footer nav (`Portfolio`, `Media & Dev`, `Compliance & Legal`), dynamic copyright year.
- `projects.json` — Catalog of 4 active projects (`shadow-run`, `hyperdrive`, `focus-timer`, `pdf-reader`).
- `announcements.txt` — Runtime `DISCORD_URL`, `YOUTUBE_URL`, and `ANNOUNCEMENT` ticker lines.

### `/apps/` Directory (Legal & Play Store Compliance)
- `apps/index.html` — Developer Hub listing `fruitopia`, `abc-app`, `mystudio-app`, and `pdf-reader` portals.
- `apps/zenwave/index.html` — Nested Developer Hub (2 levels deep, `../../` asset paths).
- `apps/abc-app/` — `privacy.html`, `terms.html`.
- `apps/fruitopia/` — `privacy-policy.html`, `terms.html`, `data-deletion.html`, `license.html`.
- `apps/mystudio-app/` — `privacy.html`, `terms.html`, `app-ads.txt`.
- `apps/pdf-reader/` — `privacy.html`, `terms.html`, `app-ads.txt`, `PRIVACY_POLICY.md`, `TERMS_AND_CONDITIONS.md`.

### Media, SEO & GitHub Pages Config
- `img/` — Studio logos (`img/logo.png`, `img/favicon.ico`), hero/banner/feature/project thumbnails.
- `app-ads.txt` — Root AdMob verification (`google.com, pub-6341159708404715, DIRECT, f08c47fec0942fa0`).
- `.nojekyll` — Ensures GitHub Pages serves all static files without Jekyll processing.
- `robots.txt`, `sitemap.xml`, `manifest.json` — SEO & PWA metadata.

---

## 3. Current Implementation Status

- `[x]` **Phase 2 Full-Site Editorial Redesign**: Extended the permanent dark Modern Indie Studio design system (`css/style.css`, `js/main.js` v4.2.0) across `games.html`, `game.html` (plus root legacy pages `shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`), `review.html`, `streams.html`, `contact.html`, `press.html`, `apps.html`, and `404.html` while keeping `/apps/` untouched and `Apps`/`Press Kit` out of shared navigation.
- `[x]` **Responsive Layouts**: Fluid `clamp()` headings/heroes, flexbox/grid layouts, zero horizontal overflow (`overflow-x: clip`), mobile-friendly touch targets.
- `[x]` **Shared Component Loading & Dynamic Root-Path Resolution**: `resolveRootPrefix()` in `js/main.js` resolves `components/header.html`, `components/footer.html`, `projects.json`, and `announcements.txt` from root, `/apps/`, and `/apps/<id>/`.
- `[x]` **Game & App Rendering**: Semantic `<img loading="lazy">` cards, local Google Play pill buttons, Steam Coming Soon/Wishlist logic, and `review.html` hash/tab filtering synchronized with `loadData()`.
- `[x]` **Legal Stylesheet & `/apps/` Presentation Modernization**: `css/legal.css` applied across all 10 legal HTML pages and 2 hub pages while preserving 100% of legal text verbatim.
- `[x]` **Forms & YouTube Facades**: Client-side `mailto:` + status feedback on `contact.html` and `press.html`; click-to-load `youtube-nocookie.com` facades on `index.html`, `game.html`, and `streams.html`.
- `[x]` **Performance, Accessibility & SEO**: Non-blocking preloader reveal, pure-CSS ticker with `prefers-reduced-motion`, `<main>` landmarks, `aria-label`s, `rel="noopener noreferrer"`, canonical tags, JSON-LD `Organization` schema on `index.html`, `.nojekyll`, and updated `sitemap.xml`.

---

## 4. Important Technical Decisions

1. **Dynamic `resolveRootPrefix()` via `script[src*="js/main.js"]`**: Chosen over `window.location.pathname` depth counting so it works identically on `https://ekdantstudio.github.io/`, custom domains, and local subdirectories without hardcoding app folder names.
2. **Pure CSS Announcement Ticker**: Replaced `jquery.marquee.min.js` with `@keyframes ticker-scroll` in `css/style.css` and duplicated items in `js/main.js` so the ticker pauses on hover/focus and stops cleanly under `prefers-reduced-motion`.
3. **YouTube Click-to-Play Facades (`.yt-facade`)**: Avoids loading 2–6 eager YouTube player bundles on initial page load; `initYouTubeFacades()` swaps the button for a `youtube-nocookie.com` iframe on click.
4. **Scoped Light-Mode Contrast**: Hero and `.page-info-section` banners retain dark gradient overlays (`::before`) and white text in both themes instead of overriding `.text-white` globally.
5. **Separated `css/legal.css`**: Keeps `/apps/` compliance pages clean, readable, and free of gaming hover/reveal effects while sharing the header, footer, and `studio_theme` toggle.
6. **Windows `ReadOnly` Attribute on Legacy `/apps/` Files**: Six files (`apps/abc-app/*.html`, `apps/mystudio-app/*.html`, `apps/pdf-reader/*.html`) had the Windows `ReadOnly` attribute set; `IsReadOnly` was cleared only on those 6 HTML files to update their presentation wrapper, while `.md` and `app-ads.txt` files were left untouched.

---

## 5. Critical Preservation Rules

1. **Never delete, rename, or relocate** existing `/apps/` directories (`abc-app`, `fruitopia`, `mystudio-app`, `pdf-reader`, `zenwave`).
2. **Preserve all `/apps/` legal documents** and their exact public URLs (linked from Google Play Console).
3. **Never modify `.md` files or `app-ads.txt`** (`app-ads.txt`, `apps/mystudio-app/app-ads.txt`, `apps/pdf-reader/app-ads.txt`, `apps/pdf-reader/*.md`) without explicit owner authorization.
4. **Preserve existing public URLs** (including legacy `shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`).
5. **Never silently rewrite, shorten, or paraphrase** legal or privacy policy text.
6. **Do not change flagged legal discrepancies** without explicit owner approval.
7. **Maintain GitHub Pages compatibility** (static HTML/CSS/JS, relative paths, `.nojekyll`).
8. **Avoid unnecessary dependencies and backend infrastructure** unless genuinely required.
9. **Preserve existing working functionality** when implementing improvements.
10. **Audit before making significant architectural changes.**

---

## 6. Known Issues & Limitations

- `[!]` **PDF Reader Privacy Policy Identity Mismatch**: `apps/pdf-reader/privacy.html` (and `terms.html`) references **"MyStudio App"** instead of **"PDF Reader"**, duplicating `apps/mystudio-app/privacy.html`. Flagged for manual owner verification; do not alter without approval.
- `[!]` **Support Email Inconsistency**: `contact.html` and `press.html` list `support@ekdantstudio.com`, whereas `apps/fruitopia/*` legal pages list `ekdant.studio@gmail.com`. Flagged for owner confirmation; do not globally replace either address.
- `[ ]` **Placeholder YouTube IDs**: `index.html`, `game.html`, `streams.html`, and `projects.json` still use `jNQXAC9IVRw`.
- `[ ]` **Generic Store URLs**: `projects.json` and `index.html` / `press.html` use generic `https://store.steampowered.com` and `https://play.google.com/store/apps/developer?id=Ekdant+Studio` links until individual store pages are live.
- `[ ]` **Live Browser & Production Testing Pending**: Local socket binding is blocked in the sandbox (`WinError 10013`), so interactive browser rendering, mobile device testing, and GitHub Pages production verification have not yet been executed.

---

## 7. Testing & Verification

### Automated Checks Executed
- **Static Site Audit Script** (`C:\Users\Singh\.gemini\antigravity\brain\994a6b8a-b8e1-4820-9b33-5b04f2349538\scratch\audit_site.py`, run 2026-12-11 after final fixes):
  - Verified 0 broken local `href`/`src`/`script`/`data-setbg` paths across all 29 HTML files.
  - Verified 0 SEO/canonical/Open Graph/Twitter metadata issues across all 29 HTML files and 24/24 valid URLs in `sitemap.xml`.
  - Verified 0 accessibility issues across all 27 active HTML files (root + `/apps/`).
  - Verified `git diff` is empty for `app-ads.txt`, `apps/mystudio-app/app-ads.txt`, `apps/pdf-reader/app-ads.txt`, `apps/pdf-reader/PRIVACY_POLICY.md`, and `apps/pdf-reader/TERMS_AND_CONDITIONS.md`.
  - Inventoried 24 unused legacy assets totaling 3,721.5 KB (~3.63 MB), left untouched pending owner approval.
- **Skill Validation Script** (`C:\Users\Singh\.agents\skills\ekdant-studio-web\scripts\validate_site.py`) & `verify_site.py`:
  - Status: Blocked in sandbox with `[Errno 13] Permission denied` reading outside workspace; run outside sandbox or in CI before release.

### Manual Testing Still Pending (Not Executable in Sandbox)
- `[ ]` Serve locally (`python -m http.server 8080`) outside the sandbox (`WinError 10013` blocks loopback client sockets and headless browser launch in sandbox) and test in Chrome, Firefox, Edge, Safari, Android Chrome, and iOS Safari (`320px`, `375px`, `390px`, `430px`, tablet, desktop, widescreen; portrait & landscape).
- `[ ]` Run Lighthouse (Performance, Accessibility, Best Practices, SEO, LCP/CLS/INP) outside the sandbox.
- `[ ]` Verify dark/light theme toggle, `review.html#games` / `#apps` ARIA tabs, `game.html?id=<id>` + missing/invalid ID fallback, `404.html` on nested paths, YouTube facades, forms, and all `/apps/` nested routes in a live browser.
- `[ ]` Verify GitHub Pages deployment after `git push origin main` (no 404s, no console errors, valid `app-ads.txt` and `sitemap.xml`).

---

## 8. Current Git State

- **Current Branch**: `main`
- **Latest Commit**: `db62e14` (`v2`)
- **Working Tree**: Uncommitted Phase 2 (v4.2) redesign changes across `css/style.css`, `js/main.js`, `components/header.html`, `components/footer.html`, `index.html`, `games.html`, `game.html`, `shadow-run.html`, `hyperdrive.html`, `focus-timer.html`, `pdf-reader.html`, `review.html`, `streams.html`, `contact.html`, `press.html`, `apps.html`, and `404.html` (plus prior v4.1 `<head>` updates). `/apps/` was not modified in Phase 2.
- **Push / Deployment Status**: **NOT committed, NOT pushed, and NOT yet browser-verified** pending Chrome remote debugging / XAMPP visual inspection across mobile (`320px–430px`) and desktop (`1440px+`) viewports.

---

## 9. Next Steps (Prioritized)

1. **[P0] `[ ]` Run External Browser, Responsive, Validator & Lighthouse Checks**
   - **Commands**: `python "C:\Users\Singh\.agents\skills\ekdant-studio-web\scripts\validate_site.py" --site-dir "D:\Projects\github\ekdantstudio.github.io"` and `python -m http.server 8080` outside the sandbox.
   - **Acceptance Criteria**: Live browser renders all root, `404.html` nested, `game.html` fallback, `review.html` tabs, and `/apps/` pages in Chrome/Firefox/Edge/Safari & mobile viewports with 0 console errors; Lighthouse scores verified.
2. **[P1] `[!]` Resolve Legal Compliance Flags (Owner Approval Required)**
   - **Files**: `apps/pdf-reader/privacy.html`, `apps/pdf-reader/terms.html`, `contact.html`, `press.html`, `apps/fruitopia/*.html`.
   - **Dependencies**: Explicit owner confirmation on PDF Reader legal text ("MyStudio App" reference) and canonical support email (`support@ekdantstudio.com` vs `ekdant.studio@gmail.com`).
   - **Acceptance Criteria**: Owner confirms or supplies exact approved wording/email; legal integrity verified afterward.
3. **[P2] `[ ]` Replace Placeholder Media & Generic Store URLs**
   - **Files**: `projects.json`, `index.html`, `streams.html`, `game.html`, `press.html`, legacy project pages, `img/recent-game/*`.
   - **Dependencies**: Real YouTube trailer IDs (replacing `jNQXAC9IVRw`), real 16:9 screenshots, and live Google Play / Steam app URLs.
   - **Acceptance Criteria**: `validate_site.py --strict-placeholders` passes with zero warnings.
4. **[P3] `[ ]` Repository Asset Cleanup (Owner Approval Required)**
   - **Files**: 24 unreferenced legacy assets (~3,721.5 KB total, e.g., `img/logo_orig.png`, `img/community-bg.jpg`, `img/ekdant-logo.png`, `img/review-bg.png`, `img/recent-game-bg.png`, `img/review-bg-2.jpg`, `img/footer-top-bg.png`, `sass/style.scss`, `img/tournament/3DLayer.obj`, `fonts/WEB BASED RESULT PUBLICATION SYSTEM FOR EDUCATION BOARDS.pdf`).
   - **Dependencies**: Owner confirmation before deleting any legacy files.
   - **Acceptance Criteria**: Only actively referenced assets remain; static audit passes.
