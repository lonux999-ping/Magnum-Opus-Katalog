# Instagram-Profile Catalog Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the Magnum Opus exhibition catalog UI (`index.html`, `stan.html`, `css/style.css`, `js/app.js`, `js/stan.js`) into an authentic Instagram profile & post-detail experience without altering `data/projects.json`, `qr.html`, or any existing functionality.

**Architecture:** Preserve all existing data structures, `CatalogUtils` (`js/utils.js`) APIs, URL routes (`stan.html?id=...`), and DOM IDs used by existing logic. Restructure `index.html` and `js/app.js` to render an Instagram-style profile header, horizontal category story highlights, and a Grid/Feed tab switcher (defaulting to a 3-column square grid), while updating `stan.html`, `js/stan.js`, and `css/style.css` for a unified light/dark Instagram aesthetic.

**Tech Stack:** Static HTML5, CSS3 (CSS custom properties, Grid, Flexbox), Vanilla ES5/ES6 JavaScript.

**Spec:** [2026-12-16-instagram-profile-redesign-design.md](file:///home/lorian/Downloads/Web%20katalog%20Informasi%20barcode/docs/superpowers/specs/2026-12-16-instagram-profile-redesign-design.md)

## Global Constraints

- Do NOT modify `data/projects.json`, `qr.html`, `css/print.css`, `js/qr.js`, or `js/utils.js`.
- Keep all existing functionality working: search, category filtering, light/dark theme toggle (`catalog-theme` in `localStorage`), favorites/likes (`catalog-favorites` in `localStorage`), share (`Web Share API` / clipboard fallback), lightbox gallery/poster preview, lazy-load YouTube/MP4 video, and `stan.html?id=...` routing.
- Maintain zero external dependencies and no build step.
- Support both light mode and dark mode (`[data-theme="dark"]` and `prefers-color-scheme: dark`).

## Review Focus

- **Empty search/filter result in Grid mode:** When search or category filter returns 0 projects, `#empty-state` must show cleanly and `#reset-filter-btn` must reset both search and active highlight back to `Semua`.
- **Like state sync across Grid, Feed, and Detail:** Toggling like on `stan.html` or in Feed mode must persist in `localStorage` and reflect immediately when switching between Grid and Feed tabs or reloading.
- **Mobile 3-column grid proportions:** On narrow screens (e.g., 360px–430px), the 3-column grid must maintain clean `1 / 1` square tiles with tight `2px–3px` gaps without horizontal overflow.
- **Projects missing `cover`, `poster`, or `video`:** Grid tiles and detail page must gracefully fall back (`item.cover || item.poster || './assets/logo/magnum-opus.webp'`) without broken images.
- **QR print page isolation:** `qr.html` shares `css/style.css`, so any global style changes in `css/style.css` must not break `.qr-toolbar`, `.qr-grid`, or `.site-header` on `qr.html`.

---

### Task 1: Instagram Profile & Detail Styles (`css/style.css`)

**Files:**
- Modify: `css/style.css`

**Interfaces:**
- Produces CSS classes consumed by Tasks 2, 3, and 4:
  - Topbar: `.ig-topbar`, `.ig-topbar-inner`, `.ig-handle-title`
  - Profile Header: `.ig-profile-header`, `.ig-profile-top`, `.ig-avatar-ring`, `.ig-avatar-img`, `.ig-profile-stats`, `.ig-stat`, `.ig-stat-value`, `.ig-stat-label`, `.ig-profile-bio`, `.ig-profile-name`, `.ig-profile-actions`
  - Story Highlights: `.ig-highlights`, `.ig-highlight-item`, `.ig-highlight-ring`, `.ig-highlight-label`, `.is-active`
  - Search & Tabs: `.ig-controls`, `.ig-search-box`, `.ig-profile-tabs`, `.ig-tab-btn`
  - Grid & Feed: `.project-grid.is-grid`, `.ig-grid-tile`, `.ig-grid-thumb`, `.ig-grid-badge`, `.ig-grid-hover`, `.project-grid.is-feed`
  - Detail Post: `.ig-detail-post`, `.ig-detail-header`, `.ig-detail-media`, `.ig-detail-actions`, `.ig-detail-caption`

- [ ] **Step 1: Update theme tokens (`:root`, `[data-theme="dark"]`, and `@media (prefers-color-scheme: dark)`) in `css/style.css`**

Update background, surface, border, and text variables to Instagram's clean light (`#fafafa` bg, `#ffffff` surface, `#dbdbdb` border, `#262626` text) and dark (`#000000` bg, `#121216` surface, `#26262b` border, `#f5f5f5` text) palettes, and add `--ig-gradient: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)`.

- [ ] **Step 2: Add Instagram Profile layout styles to `css/style.css`**

Add styles for `.ig-topbar`, `.ig-profile-header` (max-width `935px` container feel), `.ig-avatar-ring` with `--ig-gradient` border, `.ig-profile-stats` (3-column row), `.ig-highlights` (horizontal scrollable strip with hidden scrollbar and circular highlight rings), `.ig-profile-tabs` (2-tab bar with top active indicator), and `.project-grid.is-grid` (strict `grid-template-columns: repeat(3, 1fr)` with `gap: 3px` on mobile and `gap: 16px` on desktop, `aspect-ratio: 1 / 1` tiles with `object-fit: cover`, corner booth badge, and hover overlay on pointer devices). Keep `.ig-post` feed styles working inside `.project-grid.is-feed`.

- [ ] **Step 3: Add Instagram Detail Post styles and verify `qr.html` compatibility in `css/style.css`**

Add styles for `.ig-detail-post` (max-width `820px` centered card, post header with avatar & booth/zone subtitle, prominent media frame, action bar with heart/share buttons, caption block, and clean spacing for Poster, Galeri, Video, and Links sections). Verify `.qr-toolbar`, `.qr-grid`, `.site-header`, `.lightbox`, and `.toast` rules remain intact.

- [ ] **Step 4: Commit `css/style.css`**

```bash
git add -- css/style.css
git commit -m "style: add Instagram-profile and detail post styling" -- css/style.css
```

---

### Task 2: Instagram Profile HTML Structure (`index.html`)

**Files:**
- Modify: `index.html`

**Interfaces:**
- Preserves existing IDs required by `js/app.js` and `js/utils.js`: `#event-name`, `#event-tagline`, `#event-meta`, `#theme-toggle`, `#search-input`, `#category-filters`, `#results-meta`, `#project-grid`, `#empty-state`, `#reset-filter-btn`, `#error-state`, `#error-message`, `#site-footer`.
- Adds IDs for Task 3: `#profile-stats`, `#profile-ig-btn`, `#view-tabs`.

- [ ] **Step 1: Update `<header>` and `<main>` in `index.html`**

Replace the old `.site-header` and `.page-intro` with:
1. Sticky `.site-header.ig-topbar` showing the brand/handle (`#event-name`) and `#theme-toggle`.
2. `.ig-profile-header` section containing:
   - `.ig-avatar-ring` with `./assets/logo/magnum-opus.webp`
   - `#profile-stats` (3 stat slots populated dynamically by `js/app.js`)
   - `.ig-profile-bio` with `#event-tagline`, `#event-meta`, and `#profile-ig-btn`
3. `#category-filters.ig-highlights` for horizontal category highlights.
4. `.ig-controls` with `#search-input` and `#view-tabs` (`button[data-view="grid"]` active by default, `button[data-view="feed"]`).
5. `#results-meta`, `#project-grid.project-grid.is-grid`, `#empty-state`, `#error-state`, and `#site-footer`.

- [ ] **Step 2: Verify HTML structure**

Run a quick Node script or Python check to confirm all required IDs (`#event-name`, `#event-tagline`, `#event-meta`, `#theme-toggle`, `#search-input`, `#category-filters`, `#results-meta`, `#project-grid`, `#empty-state`, `#reset-filter-btn`, `#error-state`, `#site-footer`, `#profile-stats`, `#view-tabs`) exist in `index.html`.

- [ ] **Step 3: Commit `index.html`**

```bash
git add -- index.html
git commit -m "feat: restructure index.html into Instagram profile layout" -- index.html
```

---

### Task 3: Profile Rendering, Highlights & Grid/Feed Toggle (`js/app.js`)

**Files:**
- Modify: `js/app.js`

**Interfaces:**
- Consumes DOM IDs from Task 2 (`#profile-stats`, `#profile-ig-btn`, `#view-tabs`, `#category-filters`, `#project-grid`, `#search-input`, etc.) and `window.CatalogUtils`.
- Keeps `renderEventHeader(event)`, `renderCategoryChips(projects)`, `getFilteredProjects()`, `createCardHTML(item)`, `renderGrid()`, `updateLikeUI(projectId, isFav)`, `shareProject(projectId, title, btn)`, `bindEvents()`, `init()`.
- Adds `renderProfileStats(projects, event)` and `createGridTileHTML(item)`.

- [ ] **Step 1: Update `renderEventHeader(event)` and add `renderProfileStats(projects, event)` in `js/app.js`**

Populate `#profile-stats` with total works (`projects.length`), unique booths count, and unique zones count. Populate `#profile-ig-btn` href/text if `event.social && event.social.instagram` exists.

- [ ] **Step 2: Update `renderCategoryChips(projects)` to render Story Highlight items in `js/app.js`**

Render each category as `<button type="button" class="ig-highlight-item ... " data-category="..." aria-pressed="...">` with a circular `.ig-highlight-ring` thumbnail/icon (using the first matching project's cover or logo for `Semua`) and `.ig-highlight-label`. Keep `data-category` and `aria-pressed` intact so `categoryFiltersEl` click delegation works unchanged.

- [ ] **Step 3: Add `viewMode` state (`'grid'` default) and `createGridTileHTML(item)` in `js/app.js`**

In `renderGrid()`, toggle `is-grid` / `is-feed` class on `gridEl` based on `viewMode`. When `viewMode === 'grid'`, render `createGridTileHTML(item)` (clickable square tile linking to `stan.html?id=...`, showing cover image, booth pill badge, multi-media/video indicator if `images.length > 1` or `video`, and hover overlay with title, team, and like status). When `viewMode === 'feed'`, render `createCardHTML(item)`. Bind `#view-tabs` click handler in `bindEvents()`.

- [ ] **Step 4: Syntax check `js/app.js`**

Run: `node --check "js/app.js"`
Expected: Exit code 0 (no syntax errors).

- [ ] **Step 5: Commit `js/app.js`**

```bash
git add -- js/app.js
git commit -m "feat: add IG profile stats, highlights, and grid/feed toggle in app.js" -- js/app.js
```

---

### Task 4: Instagram Post Detail Layout (`stan.html` & `js/stan.js`)

**Files:**
- Modify: `stan.html`
- Modify: `js/stan.js`

**Interfaces:**
- Preserves all existing IDs in `stan.html`: `#event-name`, `#event-tagline`, `#theme-toggle`, `#share-btn`, `#project-detail`, `#not-found-state`, `#error-state`, `#lightbox`, `#lightbox-close`, `#lightbox-prev`, `#lightbox-next`, `#lightbox-img`, `#lightbox-caption`, `#lightbox-counter`, `#toast`, `#site-footer`.
- Preserves `buildMediaHTML`, `buildDescriptionHTML`, `buildPosterHTML`, `buildGalleryHTML`, `buildLinksHTML`, `renderProject`, `openLightbox`, `closeLightbox`, and `CatalogUtils.toggleFavorite` integration in `js/stan.js`.

- [ ] **Step 1: Update `stan.html` header/topbar to match `.ig-topbar` while keeping `#theme-toggle` and `#share-btn`**

Ensure the top bar matches `index.html` cleanly and `#project-detail` uses `.detail-card.ig-detail-post`.

- [ ] **Step 2: Update `renderProject(project, event)` and add like button binding in `js/stan.js`**

Structure `#project-detail` as:
1. `.ig-detail-header`: Logo/avatar + `project.team` + `Stan XX • Zona` + category pill.
2. Primary media (if `project.cover` exists, display `.ig-detail-media` clickable for lightbox; fallback to poster if no cover).
3. `.ig-detail-actions`: Like button (`.ig-heart` synced with `utils.isFavorite(project.id)` and toggling via `utils.toggleFavorite`) + Share button (`.js-share-trigger`).
4. `.ig-detail-caption`: `h1.detail-title`, team members, description paragraphs (`Tentang Karya`), and `#tags`.
5. Supporting sections: `buildMediaHTML` (if video exists), `buildPosterHTML`, `buildGalleryHTML`, `buildLinksHTML`, and `.detail-footer-actions`.

- [ ] **Step 3: Syntax check `js/stan.js`**

Run: `node --check "js/stan.js"`
Expected: Exit code 0.

- [ ] **Step 4: Commit `stan.html` and `js/stan.js`**

```bash
git add -- stan.html js/stan.js
git commit -m "feat: align stan detail page with Instagram post layout" -- stan.html js/stan.js
```

---

### Task 5: End-to-End Verification & Visual Check

**Files:**
- Verify: `index.html`, `stan.html`, `qr.html`, `css/style.css`, `js/app.js`, `js/stan.js`

- [ ] **Step 1: Run JS syntax checks across all scripts**

Run: `node --check js/utils.js && node --check js/app.js && node --check js/stan.js && node --check js/qr.js`
Expected: Exit code 0.

- [ ] **Step 2: Serve site locally and verify HTTP responses & key markers**

Start `python3 -m http.server 8765` in background or short-lived test, fetch `index.html`, `stan.html`, `qr.html`, `data/projects.json`, and `css/style.css` to confirm HTTP 200 and no broken paths.

- [ ] **Step 3: Verify git status & diff scope**

Run: `git status -s` and `git diff --stat bc0da28..HEAD` (or against initial commit) to confirm only `index.html`, `stan.html`, `css/style.css`, `js/app.js`, `js/stan.js`, and docs were touched, and `data/projects.json`, `qr.html`, `css/print.css`, `js/qr.js`, `js/utils.js` are untouched.
