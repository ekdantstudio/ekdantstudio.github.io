# Ekdant Studio Website Specification

## Architecture Overview
The site is built as a **Semi-Single Page Application (SPA)** architecture using a **Dynamic Component Engine** powered by jQuery and standard Web Fetch APIs. It is optimized for high-performance hosting on **GitHub Pages**.

### Core Engine (js/main.js v1.4+)
- **Dynamic Component Injection**: Header and Footer are fetched and injected into every page at runtime to eliminate code duplication.
- **Path Intelligence**: Automatically resolves relative paths for assets (`img`, `css`, `js`) regardless of folder depth (e.g., works in root or `/legacy-templates/`).
- **Data-Driven UI**:
  - `projects.json`: The source of truth for all games/apps.
  - `announcements.txt`: Real-time control for social links and news ticker messages.
- **Synchronized Preloader**: Ensures the UI is fully rendered before the "Preloder" fades out to prevent layout flickering.

## Working Features
1. **News Ticker**: Auto-scrolling marquee pulling from `announcements.txt`.
2. **Global Social Sync**: Updating a URL in one text file updates all header/footer links site-wide.
3. **Project Filtering**: Project tabs on `review.html` filter cards based on type (Game/App) via URL hashes or clicks.
4. **Cinematic Hero**: Supports full-width backgrounds with semi-transparent dark gradients for readability.
5. **Glassmorphism Design**: High-end UI aesthetic using `backdrop-filter: blur`.

## Deployment Requirements
- Must include `.nojekyll` in root for GitHub Pages asset serving.
- `robots.txt` and `sitemap.xml` are maintained in root for SEO.
