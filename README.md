# Web Katalog Pameran

Website statis katalog pameran karya berbasis HTML, CSS, dan JavaScript vanilla yang siap di-hosting di **GitHub Pages**. Setiap stan memiliki **QR Code unik** yang mengarah langsung ke halaman detail karya (`stan.html?id=<id>`).

## Fitur Utama

- **Katalog (`index.html`)**: Daftar semua karya dari `data/projects.json`, pencarian real-time (judul, tim, nomor stan, tag), dan filter kategori otomatis.
- **Detail Stan (`stan.html`)**: Deskripsi multi-paragraf, galeri gambar dengan lightbox, video trailer lazy-load (YouTube atau `.mp4` lokal), tautan tambahan, tombol Bagikan, dan penanganan ID tidak valid.
- **Generator & Cetak QR (`qr.html`)**: Membuat QR Code untuk setiap stan langsung di browser (tanpa CDN), input Base URL yang dapat disesuaikan, unduh PNG per stan, dan tata letak siap cetak A4.

---

## Cara Menambah atau Mengubah Karya

Panitia cukup mengedit data dan aset tanpa menyentuh kode:

1. Siapkan folder gambar di `assets/img/<id-stan>/` (misal `assets/img/stan-07/`), lalu masukkan `cover.jpg` dan gambar galeri (`1.jpg`, `2.jpg`, dst.).
   - Ukuran disarankan: `cover` ±100 KB, gambar galeri maks. ±200 KB (lebar ±1200 px).
2. Buka `data/projects.json` dan tambahkan objek baru di dalam array `"projects"`:

```json
{
  "id": "stan-07",
  "booth": "07",
  "zone": "Ruang Pameran",
  "title": "Judul Karya",
  "team": "Nama Tim",
  "members": ["Anggota 1 (TI)", "Anggota 2 (DKV)"],
  "category": "Aplikasi",
  "tags": ["web", "edukasi"],
  "summary": "Ringkasan satu kalimat untuk kartu di katalog.",
  "description": [
    "Paragraf pertama penjelasan karya.",
    "Paragraf kedua fitur dan manfaat."
  ],
  "cover": "assets/img/stan-07/cover.jpg",
  "poster": "assets/img/stan-07/poster.png",
  "images": [
    { "src": "assets/img/stan-07/1.jpg", "alt": "Keterangan gambar 1" }
  ],
  "video": {
    "type": "youtube",
    "id": "KODE_VIDEO_YOUTUBE",
    "title": "Trailer Karya"
  },
  "links": [
    { "label": "Demo", "url": "https://contoh.com" }
  ]
}
```

> **Catatan:** Field wajib hanya `id`, `title`, dan `summary`. Field seperti `zone`, `poster`, `video`, `images`, dan `links` bersifat opsional—jika kosong atau dihapus, halaman tetap tampil rapi tanpa error.

### Mengganti Video Trailer YouTube
Unggah video ke YouTube (mode *Public* atau *Unlisted*), salin ID video setelah `v=` pada URL YouTube, lalu tempel ke `video.id`.

---

## Cara Pengujian Lokal

Karena browser memblokir `fetch()` pada protokol `file://`, jalankan server lokal dari folder proyek:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

---

## Cara Deploy ke GitHub Pages

1. Buat repository publik baru di GitHub (misal `web-katalog-pameran`).
2. Commit dan push seluruh isi folder ini ke branch `main`.
3. Buka **Settings → Pages** di repository GitHub.
4. Pada **Build and deployment**, pilih **Source: Deploy from a branch**, branch `main`, folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–3 menit hingga situs aktif di `https://<username>.github.io/<nama-repo>/`.

---

## Cara Mencetak QR Code Stan

1. Setelah situs aktif di GitHub Pages, buka `https://<username>.github.io/<nama-repo>/qr.html`.
2. Pastikan kolom **Base URL** sudah sesuai dengan URL final situs Anda (akhiran `/`).
3. Klik **Perbarui QR** bila Anda mengubah Base URL.
4. Klik **Unduh PNG** untuk menyimpan QR per stan, atau klik **Cetak Semua (A4)** untuk mencetak seluruh QR ke kertas A4 (2 QR per baris).
5. Selama `id` stan di `data/projects.json` tidak diubah, isi karya dapat diperbarui kapan saja tanpa perlu mencetak ulang QR.
