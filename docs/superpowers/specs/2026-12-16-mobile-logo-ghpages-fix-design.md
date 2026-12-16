# Desain Perbaikan Layout Smartphone, Tombol Ikuti, & Bug GitHub Pages

**Tanggal:** 2026-12-16

## 1. Masalah & Tujuan
1. **Bug "Gagal memuat katalog" di GitHub Pages:** Memastikan pengambilan `data/projects.json` tangguh terhadap variasi path/cache di GitHub Pages dan tidak ada error JS pada `init()`.
2. **Layout Logo & Profil di Smartphone:** Menyusun ulang area profil di layar `<= 680px` agar logo avatar, statistik, bio, dan tombol aksi tertata rapi seperti profil Instagram mobile.
3. **Tombol "Ikuti":** Mengarahkan tombol langsung ke URL Instagram resmi Magnum Opus (`event.social.instagram.url`, sama dengan footer).

## 2. Perubahan yang Dilakukan
- **`js/utils.js`:** `loadProjectsData()` mencoba `./data/projects.json` lalu fallback `data/projects.json` dengan `cache: 'no-cache'`.
- **`index.html` & `js/app.js`:**
  - Membungkus teks handle topbar dalam `<span id="event-handle-text">` agar `renderEventHeader` aman tanpa `childNodes[0]`.
  - Memperjelas label tombol `#profile-ig-btn` menjadi `Ikuti Instagram` dan memastikan `href` sinkron dengan `event.social.instagram.url`.
  - Menampilkan detail pesan error teknis di `#error-message` jika `init()` gagal.
- **`css/style.css`:**
  - Pada `@media (max-width: 680px)`: menata `.ig-profile-top` menjadi baris atas khusus avatar (`78px`) + 3 statistik (`karya | stan | zona`), diikuti bio & tombol aksi lebar penuh (`grid-template-columns: 1fr 1fr`).
  - Memastikan `.site-header.ig-topbar .brand-logo` tetap `34px x 34px` di semua ukuran layar (tidak tertimpa aturan `@media (max-width: 480px)`).
