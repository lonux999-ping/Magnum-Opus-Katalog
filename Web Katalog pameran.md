# Web Katalog Pameran

> Dokumen ini adalah **brief tugas + blueprint** untuk AI (atau developer) yang akan membangun web katalog pameran karya berbasis **website statis** yang di-hosting di **GitHub Pages**. Setiap stan memiliki **QR Code / barcode sendiri** yang membuka halaman informasi karya stan tersebut (teks, gambar, dan video trailer).

---

## 1. Ringkasan Proyek

| Item | Keterangan |
|---|---|
| Nama proyek | Web Katalog Pameran |
| Jenis | Website statis (tanpa backend, tanpa database server) |
| Hosting | GitHub Pages (langsung dari repository) |
| Pengguna utama | Pengunjung pameran (mayoritas lewat HP, scan QR) |
| Pengelola | Panitia pameran (mengisi data lewat file JSON dan folder aset) |
| Bahasa antarmuka | Bahasa Indonesia |

### Tujuan
1. Menampilkan **katalog semua karya/proyek** yang dipamerkan dalam satu halaman.
2. Setiap stan punya **halaman detail sendiri** dengan informasi lengkap: deskripsi (teks), galeri gambar, dan video trailer.
3. Setiap stan punya **QR Code unik** yang diarahkan langsung ke halaman detail stan tersebut. QR dicetak dan ditempel di stan.
4. Panitia dapat **menambah/mengubah karya hanya dengan mengedit file data**, tanpa mengubah kode.

### Di Luar Cakupan (jangan dibuat)
- Login, akun pengguna, atau panel admin berbasis server.
- Database eksternal (MySQL, Firebase, dll.).
- Framework berat yang memerlukan server runtime (Next.js SSR, Laravel, dll.).

---

## 2. Peran dan Aturan untuk AI

Kamu adalah **front-end developer** yang membangun proyek ini. Patuhi aturan berikut:

1. **Wajib statis.** Hanya HTML, CSS, dan JavaScript (vanilla). Boleh memakai library kecil via file lokal atau CDN, tetapi jangan membutuhkan proses build agar situs bisa jalan. Jika memakai script build (misal untuk QR), itu hanya opsional dan hasilnya harus di-commit.
2. **Siap GitHub Pages.** Semua path harus **relatif** (contoh `./data/projects.json`, bukan `/data/projects.json`) karena situs sering berada di sub-path `https://username.github.io/nama-repo/`.
3. **Mobile-first.** Pengunjung membuka lewat HP setelah scan QR. Rancang untuk layar 360px terlebih dahulu.
4. **Data terpisah dari tampilan.** Seluruh isi karya berasal dari `data/projects.json`. Jangan menulis isi karya langsung (hardcode) di HTML.
5. **Routing sederhana tanpa 404.** GitHub Pages tidak mendukung rewrite URL. Gunakan **query string** (`stan.html?id=stan-01`), bukan path palsu seperti `/stan/stan-01`.
6. **Ringan dan cepat.** Gambar dioptimalkan, video di-embed (bukan diunggah file besar), dan elemen berat dimuat secara lazy.
7. **Jangan menambah fitur di luar brief** tanpa diminta. Jika ada hal yang ambigu, pilih solusi paling sederhana dan catat asumsinya di bagian "Catatan Asumsi" pada akhir pekerjaan.
8. **Tulis kode yang rapi dan berkomentar singkat**, agar mudah dipahami mahasiswa/panitia yang mengelola.

---

## 3. Fitur yang Harus Ada

### 3.1 Halaman Katalog (`index.html`)
- Header: judul pameran, tagline, logo (opsional).
- Kolom **pencarian** (cari berdasarkan nama karya, nama tim, atau tag).
- **Filter kategori/tag** (contoh: Web, Mobile, IoT, Game, AI, Desain).
- Grid **kartu karya**: thumbnail, judul, nama tim, nomor stan, tag.
- Klik kartu membuka `stan.html?id=<id>`.
- Menampilkan pesan ramah jika hasil pencarian kosong.
- Footer: informasi penyelenggara dan tahun.

### 3.2 Halaman Detail Stan (`stan.html`)
Membaca parameter `id` dari URL, lalu mengambil data dari `projects.json`.
- Judul karya, nomor stan, nama tim/anggota, kategori/tag.
- **Deskripsi** karya (mendukung beberapa paragraf).
- **Galeri gambar** (grid atau slider) dengan klik untuk memperbesar (lightbox sederhana).
- **Video trailer**: embed YouTube (disarankan) atau file `.mp4` kecil. Gunakan *lazy load* (thumbnail dulu, iframe dimuat saat diklik).
- **Tautan tambahan** (opsional): demo, repository, poster PDF, kontak tim.
- Tombol **Kembali ke Katalog**.
- Tombol **Bagikan** (Web Share API bila tersedia, fallback salin tautan).
- Jika `id` tidak ditemukan: tampilkan halaman "Karya tidak ditemukan" beserta tautan ke katalog.

### 3.3 Halaman Cetak QR (`qr.html`)
Halaman bantu untuk panitia:
- Membuat **QR Code untuk setiap stan** langsung di browser (membaca `projects.json`).
- QR mengarah ke `BASE_URL + "stan.html?id=" + id`.
- Tampilan **siap cetak** (A4, beberapa QR per halaman) berisi: QR, nomor stan, nama karya.
- Ada kolom input **Base URL** (default: URL halaman saat ini tanpa nama file) agar mudah diganti setelah domain final diketahui.
- Tombol **Unduh PNG** per QR dan tombol **Cetak** (CSS `@media print`).

### 3.4 Kualitas Umum
- Responsif (HP, tablet, desktop).
- Aksesibel: atribut `alt` pada gambar, kontras warna cukup, navigasi keyboard, `lang="id"`.
- Meta tag SEO dasar + Open Graph (judul, deskripsi, gambar) agar tautan cantik saat dibagikan.
- Favicon.
- Mode gelap otomatis (`prefers-color-scheme`) bersifat opsional.

---

## 4. Struktur Folder (Blueprint)

```text
web-katalog-pameran/
├── index.html              # Halaman katalog (daftar semua karya)
├── stan.html               # Halaman detail satu stan (?id=...)
├── qr.html                 # Halaman pembuat & cetak QR untuk panitia
├── README.md               # Dokumentasi untuk pengguna/panitia
├── css/
│   ├── style.css           # Gaya utama (variabel warna, layout, komponen)
│   └── print.css           # Gaya khusus cetak untuk qr.html
├── js/
│   ├── app.js              # Logika katalog: load data, cari, filter, render kartu
│   ├── stan.js             # Logika halaman detail: baca ?id, render konten
│   ├── qr.js               # Logika pembuat QR (memakai library QR)
│   └── utils.js            # Fungsi bantu (fetch JSON, escape HTML, dll.)
├── lib/
│   └── qrcode.min.js       # Library QR disimpan lokal agar tidak bergantung CDN
├── data/
│   └── projects.json       # SUMBER DATA semua karya (diedit panitia)
├── assets/
│   ├── img/
│   │   ├── stan-01/        # cover.jpg, 1.jpg, 2.jpg, ...
│   │   └── stan-02/
│   ├── logo/               # Logo pameran, favicon
│   └── pdf/                # (opsional) poster/dokumen
└── .nojekyll               # Mencegah Jekyll memproses file di GitHub Pages
```

---

## 5. Skema Data (`data/projects.json`)

```json
{
  "event": {
    "name": "Pameran Karya Mahasiswa 2026",
    "tagline": "Scan, jelajahi, dan temukan karya terbaik",
    "organizer": "Nama Penyelenggara",
    "date": "2026-12-20",
    "location": "Nama Gedung / Kampus"
  },
  "projects": [
    {
      "id": "stan-01",
      "booth": "01",
      "title": "Nama Karya",
      "team": "Nama Tim",
      "members": ["Anggota 1", "Anggota 2"],
      "category": "Web",
      "tags": ["web", "iot"],
      "summary": "Ringkasan satu kalimat untuk kartu di katalog.",
      "description": [
        "Paragraf pertama deskripsi lengkap karya.",
        "Paragraf kedua: fitur, teknologi, dan manfaat."
      ],
      "cover": "assets/img/stan-01/cover.jpg",
      "images": [
        { "src": "assets/img/stan-01/1.jpg", "alt": "Tampilan beranda aplikasi" },
        { "src": "assets/img/stan-01/2.jpg", "alt": "Tampilan dashboard" }
      ],
      "video": {
        "type": "youtube",
        "id": "KODE_VIDEO_YOUTUBE",
        "title": "Trailer Nama Karya"
      },
      "links": [
        { "label": "Demo", "url": "https://contoh.com" },
        { "label": "Repository", "url": "https://github.com/user/repo" }
      ]
    }
  ]
}
```

**Aturan data:**
- `id` harus **unik**, huruf kecil, tanpa spasi (gunakan tanda hubung). ID inilah yang dipakai di QR.
- `video.type` yang didukung: `"youtube"` (isi `id`) dan `"file"` (isi `src` ke `.mp4` lokal berukuran kecil).
- Semua field opsional kecuali `id`, `title`, dan `summary`. Tampilan **tidak boleh error** bila field opsional kosong (misal tanpa video, tanpa tautan).
- Path gambar selalu relatif dari root repository.

---

## 6. Alur Kerja QR Code

1. Panitia mengisi `projects.json` dan mengunggah aset.
2. Situs di-deploy ke GitHub Pages sehingga URL final diketahui, contoh `https://username.github.io/web-katalog-pameran/`.
3. Panitia membuka `qr.html`, memastikan **Base URL** benar, lalu mencetak QR tiap stan.
4. Tiap QR berisi URL: `https://username.github.io/web-katalog-pameran/stan.html?id=stan-01`.
5. Pengunjung scan QR di stan, langsung melihat informasi karya stan tersebut.

**Catatan penting:** QR menyimpan URL, bukan data karya. Selama `id` tidak diubah, isi halaman bisa diperbarui kapan saja **tanpa perlu mencetak ulang QR**. Jika URL domain/repo berubah, QR harus dibuat ulang.

---

## 7. Desain dan UX

- **Gaya:** bersih, modern, kontras jelas, mudah dibaca di ruangan terang dan ramai.
- **Warna:** definisikan sebagai CSS variables di `:root` (primary, accent, background, text) agar mudah diganti panitia.
- **Tipografi:** satu font sans-serif (boleh Google Fonts, sediakan fallback system font).
- **Komponen:** kartu dengan sudut membulat, bayangan halus, tombol besar (min. 44px) agar mudah disentuh.
- **Hierarki halaman detail:** judul, video trailer, deskripsi, galeri, tautan, lalu tombol kembali.
- **Performa:** `loading="lazy"` untuk gambar, `aspect-ratio` agar tidak melompat saat memuat, thumbnail video lazy.
- **Ukuran aset:** gambar maksimal ±200 KB per file (lebar 1200px), cover ±100 KB.

---

## 8. Langkah Pengerjaan untuk AI (Urutan)

- [ ] **Langkah 1 – Kerangka:** buat struktur folder dan file kosong sesuai bagian 4, termasuk `.nojekyll`.
- [ ] **Langkah 2 – Data contoh:** isi `projects.json` dengan **minimal 6 karya contoh** (gambar placeholder boleh berupa SVG/warna polos) agar bisa langsung diuji.
- [ ] **Langkah 3 – Katalog:** bangun `index.html`, render kartu dari JSON, tambah pencarian dan filter.
- [ ] **Langkah 4 – Detail stan:** bangun `stan.html` + `stan.js` (deskripsi, galeri + lightbox, video lazy, tombol bagikan, penanganan id tidak valid).
- [ ] **Langkah 5 – QR:** bangun `qr.html` + `qr.js` dengan library lokal, input Base URL, unduh PNG, dan layout cetak.
- [ ] **Langkah 6 – Poles:** responsif, aksesibilitas, meta/OG, favicon, mode cetak.
- [ ] **Langkah 7 – Dokumentasi:** tulis README pengguna (cara menambah karya, cara deploy, cara cetak QR).
- [ ] **Langkah 8 – Uji:** jalankan checklist pada bagian 10.

---

## 9. Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (publik), misal `web-katalog-pameran`.
2. Unggah/commit semua file ke branch `main`.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Source: Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
5. Tunggu 1–3 menit, situs aktif di `https://<username>.github.io/<nama-repo>/`.
6. Buka `qr.html` di URL tersebut untuk membuat QR final.

**Pengujian lokal** (karena `fetch` tidak bisa jalan lewat `file://`): jalankan server lokal, misalnya `python -m http.server 8000` lalu buka `http://localhost:8000`.

---

## 10. Kriteria Penerimaan (Checklist Pengujian)

- [ ] Situs berjalan penuh di GitHub Pages **dalam sub-path repo** (tidak ada path absolut yang rusak).
- [ ] `index.html` menampilkan semua karya dari JSON; pencarian dan filter bekerja.
- [ ] `stan.html?id=stan-01` menampilkan data yang benar; ID salah menampilkan halaman "tidak ditemukan".
- [ ] Karya **tanpa video / tanpa galeri / tanpa tautan** tetap tampil rapi tanpa error di console.
- [ ] Video YouTube dimuat lazy dan dapat diputar di HP.
- [ ] `qr.html` menghasilkan QR untuk setiap karya; hasil scan membuka halaman stan yang benar.
- [ ] Hasil cetak QR rapi di A4 dan terbaca saat discan dari jarak ±30 cm.
- [ ] Tampilan nyaman di lebar 360px, 768px, dan 1280px.
- [ ] Skor Lighthouse mobile idealnya: Performance ≥ 85, Accessibility ≥ 90.
- [ ] Menambah karya baru **hanya** dengan edit `projects.json` + unggah aset (tanpa ubah kode).

---

## 11. Prompt Siap Pakai untuk AI Lain

Salin teks di bawah ini ke AI, lalu lampirkan file README ini sebagai konteks.

```text
Kamu adalah front-end developer berpengalaman. Baca seluruh isi file README
"Web Katalog Pameran" yang saya lampirkan, lalu bangun proyeknya.

TUGAS:
Buat website katalog pameran karya berbasis HTML, CSS, dan JavaScript vanilla
yang statis dan siap di-hosting di GitHub Pages. Setiap stan memiliki QR Code
sendiri yang membuka halaman informasi karya stan tersebut (teks, galeri
gambar, dan video trailer).

WAJIB:
1. Ikuti struktur folder pada bagian 4 dan skema data pada bagian 5.
2. Gunakan path relatif (aman untuk sub-path GitHub Pages) dan routing
   berbasis query string (stan.html?id=...).
3. Seluruh data karya dibaca dari data/projects.json, jangan hardcode.
4. Bangun tiga halaman: index.html (katalog + cari + filter), stan.html
   (detail + galeri + video lazy + bagikan), qr.html (generator & cetak QR).
5. Mobile-first, aksesibel, ringan, antarmuka berbahasa Indonesia.
6. Sertakan minimal 6 data contoh dan aset placeholder agar langsung bisa diuji.
7. Jangan menambah fitur di luar brief (tanpa backend, tanpa login, tanpa DB).

KELUARAN:
- Seluruh file proyek lengkap, per file, dengan nama path yang jelas.
- Panduan singkat: cara menambah karya, cara deploy, cara mencetak QR.
- Bagian "Catatan Asumsi" bila ada keputusan yang kamu ambil sendiri.
- Verifikasi sendiri kode terhadap checklist pada bagian 10 sebelum menjawab.

Kerjakan bertahap sesuai bagian 8. Jika ada hal yang benar-benar ambigu dan
tidak bisa diasumsikan dengan aman, ajukan maksimal satu pertanyaan singkat.
```

---

## 12. Panduan Singkat untuk Panitia (Setelah Situs Jadi)

**Menambah karya baru**
1. Buat folder `assets/img/stan-XX/`, isi `cover.jpg` dan gambar pendukung.
2. Tambahkan satu objek baru di `data/projects.json` dengan `id` unik.
3. Commit dan push. Situs diperbarui otomatis dalam beberapa menit.
4. Buka `qr.html`, unduh/cetak QR untuk stan baru.

**Mengganti video trailer:** unggah video ke YouTube (mode *Unlisted* atau *Public*), salin kode setelah `v=` pada URL, tempel ke `video.id`.

**Tips:** simpan satu *template* objek karya kosong di dokumen terpisah agar penyalinan data tiap tim seragam.

---

## 13. Catatan Asumsi (diisi AI setelah pengerjaan)

- **Library QR lokal (`lib/qrcode.min.js`)**: Diimplementasikan sebagai generator QR Code ISO/IEC 18004 (Byte UTF-8, Error Correction Level M, Versi 1–14) tanpa dependensi eksternal agar tetap berjalan 100% offline/statis tanpa CDN.
- **Gambar placeholder (`assets/img/stan-01..06/*.svg`)**: Menggunakan SVG ringan (±1 KB per file) sebagai placeholder agar situs langsung siap diuji. Panitia dapat menggantinya dengan `.jpg`/`.webp` sesuai panduan di `README.md`.
- **Video YouTube lazy-load**: Menggunakan domain `https://www.youtube-nocookie.com/embed/` dan thumbnail `https://i.ytimg.com/vi/<id>/hqdefault.jpg` yang baru memuat `iframe` setelah tombol putar diklik.
- **Mode gelap**: Mengikuti preferensi sistem (`prefers-color-scheme: dark`) secara otomatis melalui CSS variables di `:root`, sementara mode cetak (`print.css`) selalu memaksa latar putih dan teks hitam agar QR mudah dipindai.
- **Tombol Bagikan**: Memakai `navigator.share` bila didukung browser seluler, dan otomatis fallback menyalin URL ke clipboard pada browser desktop.

---

*Dokumen ini dibuat sebagai brief dan blueprint proyek. Sesuaikan nama pameran, warna, dan kategori sesuai kebutuhan acara.*
