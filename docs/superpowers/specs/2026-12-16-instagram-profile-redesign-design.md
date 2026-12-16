# Desain Pembaruan Tampilan Web Katalog Pameran (Gaya Profil Instagram)

**Tanggal:** 2026-12-16  
**Proyek:** Web Katalog Pameran Magnum Opus (`UNFILTERED: Reality of Tech and Design`)

---

## 1. Tujuan & Latar Belakang (Intent & Why)

Memperbarui tampilan visual web katalog pameran **Magnum Opus** agar menyerupai **halaman profil Instagram** untuk sebuah katalog pameran resmi, tanpa mengubah data, alur kerja, maupun fitur yang sudah berjalan.

Tujuannya adalah memberikan pengalaman kurasi visual yang modern, bersih, dan langsung akrab bagi pengunjung pameran (baik yang datang lewat pemindaian QR stan maupun membuka halaman utama katalog).

---

## 2. Goals, Non-Goals, dan Anti-Goals

### Goals
- Mengubah halaman utama (`index.html`) menjadi tata letak **Profil Instagram**:
  - Top bar ringkas menampilkan handle acara (`@magnumopus.exh`) dan tombol mode terang/gelap.
  - **Profile Header** berisi logo acara berbingkai *story ring*, statistik ringkas (jumlah Karya, Stan, dan Zona), nama & bio acara (tagline, penyelenggara, jadwal, lokasi), serta tombol aksi menuju akun Instagram resmi.
  - **Story Highlights** horizontal sebagai pintasan filter kategori karya (menggantikan atau melengkapi tampilan chip filter standar dengan gaya lingkaran IG).
  - **Tab Profil** untuk beralih antara tampilan **Grid 3 Kolom** (default, khas profil Instagram) dan **Feed** (daftar postingan lengkap seperti sebelumnya), dilengkapi bilah pencarian yang ringkas.
- Menyesuaikan tampilan halaman detail karya (`stan.html`) agar seragam dengan nuansa **detail postingan Instagram** (header tim & nomor stan, media utama, tombol aksi suka & bagikan, deskripsi & tag bergaya caption, serta bagian poster, galeri *lightbox*, video trailer, dan tautan tambahan tetap tertata rapi).
- Memperbaiki estetika keseluruhan di `css/style.css` (tipografi, kontras mode terang & gelap, jarak/spacing, hover/tap state, dan responsivitas mobile hingga desktop).

### Non-Goals
- Mengubah struktur atau isi `data/projects.json`.
- Mengubah atau mendesain ulang halaman cetak QR (`qr.html` dan `css/print.css`).
- Menambah backend, framework JS/CSS baru, atau proses build (tetap static HTML/CSS/JS murni).
- Menambah fitur baru di luar yang sudah ada (seperti komentar, login, atau analitik).

### Anti-Goals
- Merusak fungsi yang sudah ada: pencarian, filter kategori, mode terang/gelap (`localStorage`), simpan suka/favorit (`localStorage`), tombol bagikan (`Web Share API` / clipboard), *lightbox* galeri & poster, lazy-load video YouTube/MP4, atau tautan `stan.html?id=...`.
- Membuat grid foto terlihat penuh sesak teks hingga menghilangkan kesan visual bersih khas profil Instagram.

---

## 3. Batasan (Constraints)

- **Teknologi:** Tetap menggunakan HTML, CSS, dan Vanilla JS tanpa dependensi eksternal tambahan.
- **Kompatibilitas Data & URL:** Semua ID elemen, parameter `?id=...`, struktur `data/projects.json`, dan perilaku `CatalogUtils` (`js/utils.js`) harus tetap kompatibel.
- **Responsivitas & Aksesibilitas:** Nyaman digunakan di ponsel (pengunjung scan QR di lokasi) maupun desktop, mendukung mode terang dan gelap, serta menjaga atribut aksesibilitas (`aria-*`, kontras teks, navigasi keyboard).

---

## 4. Pendekatan yang Dipertimbangkan (Approaches)

1. **Pendekatan 1 — Profil Instagram Lengkap + Tab Grid/Feed + Detail Seragam *(Dipilih)***
   - Menghadirkan *Profile Header*, *Highlights* kategori, Tab Grid 3 Kolom (default) & Feed, serta halaman detail bergaya postingan IG.
   - *Trade-off:* Membutuhkan pembaruan ringan pada markup HTML dan fungsi render di `js/app.js` dan `js/stan.js`, namun memberikan pengalaman profil Instagram yang paling utuh dan seragam tanpa mengorbankan kemudahan membaca ringkasan di mode Feed.
2. **Pendekatan 2 — Profil Instagram Murni (Grid 3 Kolom Saja)**
   - Hanya menampilkan Grid 3 Kolom tanpa opsi Feed dan tanpa penyesuaian tata letak halaman detail.
   - *Trade-off:* Lebih simpel, tetapi pengunjung tidak bisa melihat ringkasan atau tombol suka langsung di halaman utama, dan halaman detail terasa terpisah gayanya.
3. **Pendekatan 3 — Poles CSS Saja Tanpa Mengubah Struktur**
   - Mempertahankan HTML dan JS apa adanya, hanya mengubah gaya CSS.
   - *Trade-off:* Perubahan paling minim, tetapi tidak dapat menghadirkan *Profile Header* maupun *Highlights* khas profil Instagram.

**Alasan pemilihan:** Pendekatan 1 dipilih oleh pengguna karena memenuhi kebutuhan tampilan profil katalog pameran ala Instagram secara utuh sekaligus tetap menjaga fungsionalitas dan kenyamanan navigasi pengunjung.

---

## 5. Rancangan Tampilan & Arsitektur UI

### A. Halaman Utama (`index.html` + `js/app.js` + `css/style.css`)
1. **Top Navigation Bar (Sticky):**
   - Kiri: Ikon/logo kecil + handle `@magnumopus.exh` (atau nama acara dari `projects.json`).
   - Kanan: Tombol *toggle* tema terang/gelap (`#theme-toggle`).
2. **Profile Header:**
   - Avatar/logo acara (`./assets/logo/magnum-opus.webp`) dalam lingkaran berbingkai gradien *story ring* (Instagram-style).
   - Statistik 3 kolom di samping avatar: **Karya** (jumlah total proyek), **Stan** (jumlah stan unik), dan **Zona** (jumlah zona unik), dihitung dinamis dari `projects.json`.
   - Bio acara: Nama acara, tagline, penyelenggara, tanggal (`dateRange`), dan lokasi (`location`).
   - Tombol aksi profil: Tautan **Ikuti @magnumopus.exh** (jika tersedia di `event.social.instagram`) dan tombol cepat ke **Karya Disukai** atau reset filter.
3. **Story Highlights (Filter Kategori):**
   - Deretan lingkaran horizontal yang bisa digeser (*horizontal scroll* di mobile) mewakili kategori (`Semua`, `Game`, `Web`, `Desain`, dll. secara dinamis dari `projects.json`).
   - Klik pada lingkaran highlight memfilter karya berdasarkan kategori tersebut (menggantikan atau menyinkronkan `#category-filters` dengan kelas `.is-active`).
4. **Search & Profile View Tabs:**
   - Bilah pencarian ringkas (`#search-input`) untuk mencari judul, tim, nomor stan, zona, atau tag.
   - Tab pemilih tampilan di bawah bio/search:
     - **Grid** (default, ikon grid 3x3): Menampilkan karya dalam grid **3 kolom** (`aspect-ratio: 1 / 1` atau `4 / 5` konsisten di semua ukuran layar dengan gap tipis khas Instagram, mis. `2px`–`4px` di mobile dan `16px`–`24px` di desktop atau tetap rapat khas IG). Setiap tile menampilkan gambar sampul/poster, lencana kecil nomor stan (mis. `Stan 01`) atau indikator multi-media/video di pojok, serta overlay saat *hover* (desktop) berupa judul singkat, tim, dan status suka.
     - **Feed** (ikon daftar/post): Menampilkan kartu `.ig-post` bergaya feed seperti implementasi sebelumnya bagi pengunjung yang ingin langsung membaca ringkasan dan menekan tombol suka/bagikan.
   - Counter `#results-meta`, `#empty-state`, dan `#error-state` tetap dipertahankan.

### B. Halaman Detail Karya (`stan.html` + `js/stan.js` + `css/style.css`)
1. **Topbar Detail:** Tombol kembali ke profil (`← Kembali ke Katalog`), tombol tema, dan tombol bagikan (`#share-btn`).
2. **Kartu Detail Bergaya Postingan Instagram:**
   - **Post Header:** Avatar/inisial tim + nama tim (`team`), lokasi/zona & nomor stan (`Stan XX • Zona`), serta kategori.
   - **Media Utama:** Poster atau gambar sampul utama (atau video trailer bila tersedia) disajikan menonjol dan dapat diketuk untuk *lightbox*.
   - **Action Bar:** Tombol Suka (`ig-heart` terhubung dengan `CatalogUtils.toggleFavorite`), Bagikan (`js-share-trigger`), dan tautan eksternal bila ada.
   - **Caption & Info Karya:** Judul karya (`h1`), daftar anggota tim (`members`), paragraf deskripsi (`Tentang Karya`), dan tag `#...`.
   - **Bagian Pendukung:** Poster Karya (jika belum jadi media utama atau tetap dalam bagian terpisah yang rapi), Galeri Gambar (*grid* foto yang membuka *lightbox* dengan navigasi prev/next), Video Trailer (YouTube facade / MP4), dan Tautan Tambahan.

### C. Sistem Warna & Tipografi (`css/style.css`)
- **Mode Terang:** Latar bersih khas Instagram (`#ffffff` untuk surface, `#fafafa` untuk latar luar, `#dbdbdb` / `#efefef` untuk border halus, teks `#0f172a` / `#262626`), dipadukan dengan aksen gradien khas Instagram (`#f09433` → `#dc2743` → `#bc1888`) untuk *story ring* dan elemen aksen pilihan, serta warna primer yang harmonis.
- **Mode Gelap:** Latar gelap khas Instagram (`#000000` / `#0a0a0c` untuk latar, `#121216` untuk surface, `#26262b` untuk border, teks `#f5f5f5`), menjaga kontras tetap tinggi dan nyaman di mata.

---

## 6. Yang Diserahkan ke Tahap Implementasi (Builder)

- Menentukan ukuran persis *gap* grid (misal `3px` di mobile, `12px`/`16px` di desktop) dan proporsi kartu grid (`1 / 1`) agar gambar poster maupun landscape tetap terpotong rapi (`object-fit: cover`).
- Memastikan seluruh event listener di `js/app.js` dan `js/stan.js` (pencarian debounce, filter kategori, toggle Grid/Feed, tombol like/favorit di Grid/Feed/Detail, share, lightbox, dan video facade) bekerja tanpa regresi.
- Melakukan uji visual langsung di browser (desktop & viewport mobile, mode terang & gelap) serta memeriksa tidak ada error di console.
