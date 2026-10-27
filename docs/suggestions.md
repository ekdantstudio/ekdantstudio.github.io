# Ekdant Studio Roadmap & Suggestions

## High Priority (AAA Studio Standards)
- [x] **High-Performance Engine (v1.6)**: Added parallel component loading, lazy-load for data, and a 3-second fail-safe reveal timer to prevent "Preloader Hang".
- [ ] **Video Hero Backgrounds**: Replace static slider images with compressed MP4/WebM loops of actual gameplay (target file size < 5MB).
- [ ] **WebP Migration**: Convert all screenshots from JPG to WebP to reduce load times by ~30-50%.
- [ ] **Official Store Badges**: Replace generic buttons with official Google Play SVGs.
- [ ] **App-Ads.txt**: Mandatory for monetization (AdMob/AdSense).
- [ ] **Dynamic Individual Pages**: Refactor `shadow-run.html`, etc., to populate from `projects.json` rather than static HTML.

## Visual & UX Enhancements
- [ ] **Scroll Animations**: Implement an Intersection Observer to "fade-up" content as users scroll.
- [ ] **Press Kit**: Create a `/press/` folder containing a studio media kit (Logos, Hi-Res Icons, Contact Info).
- [ ] **404 Branded Page**: Custom `404.html` to keep users in the funnel if they hit a broken link.
- [ ] **PWA Manifest**: Add `manifest.json` for "Add to Home Screen" support on Android devices.

## Performance & SEO
- [ ] **JSON Cache Busting**: Add versioning to fetch calls (e.g., `projects.json?v=1.0`) to force browser updates when data changes.
- [ ] **Sub-resource Integrity (SRI)**: Add hash checks to all CDN links for maximum security.
