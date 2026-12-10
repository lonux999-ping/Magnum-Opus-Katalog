# Rancang Bangun Permainan Suit Jepang (Batu-Gunting-Kertas) Dua Pemain Berbasis Deteksi Gestur Tangan Menggunakan MediaPipe dan OpenCV

**Acara / Afiliasi:** Pameran Karya Ilmiah & Teknologi • Universitas Selamat Sri (UNISS) • Magnum Opus (UNFILTERED)  
**Pembuat:** Muhammad Wafiqul Huda (20123001)

---

## 1. Latar Belakang

Permainan suit Jepang (batu-gunting-kertas) adalah permainan interaktif populer yang diadaptasikan ke dalam teknologi computer vision. Sistem ini memanfaatkan MediaPipe Hands (deteksi 21 landmarks tangan) dan OpenCV secara real-time tanpa sentuhan (touchless). Dikembangkan untuk dua pemain (Player 1 & Player 2), sistem ini mendeteksi gestur tangan secara simultan dengan kamera tunggal, memicu gestur mulai, hitung mundur, dan penentuan pemenang secara otomatis untuk pameran interaktif.

---

## 2. Tujuan & Manfaat

### Tujuan
- Mengembangkan sistem deteksi gestur tangan real-time untuk batu, gunting, kertas.
- Menyediakan mode permainan dua pemain (Player 1 & Player 2) berbasis satu kamera.
- Menerapkan gestur mulai (jempol & kelingking terbuka) disertai hitung mundur visual dan audio.

### Manfaat
- Menjadi wahana pameran interaktif berbasis AI yang edukatif bagi pengunjung.
- Media pembelajaran computer vision praktis menggunakan Python.
- Dasar pengembangan antarmuka bebas sentuhan (touchless UI).

---

## 3. Metode Penelitian & Alur Sistem

**Tahapan:** Studi Literatur → Perancangan Arsitektur → Implementasi Python (OpenCV, MediaPipe, playsound, threading) → Pengujian & Kalibrasi → Evaluasi.

**Alur Sistem:**
Kamera BGR → RGB Frame → MediaPipe 21 Landmarks → Deteksi Gestur Mulai → Hitung Mundur (3-2-1) → Penilaian & Suara

---

## 4. Hasil & Pembahasan

### Aturan Deteksi Gestur (MediaPipe 21 Landmarks)
- **BATU:** Semua ujung jari tertekuk ke arah telapak tangan.
- **GUNTING:** Jari telunjuk & tengah lurus, jari lainnya tertekuk.
- **KERTAS:** Kelima jari terbuka lurus ke atas.
- **GESTUR MULAI:** Jempol & kelingking terbuka (Shaka sign).

### Aturan Penentuan Pemenang
- Batu mengalahkan Gunting | Gunting mengalahkan Kertas | Kertas mengalahkan Batu.
- Skor dan pemenang ditampilkan langsung pada layar dengan pengisi suara otomatis.

### Tabel Gestur dan Logika Landmarks

| Gestur | Logika Landmarks |
| --- | --- |
| BATU | Semua jari tertekuk |
| GUNTING | Telunjuk & Tengah lurus |
| KERTAS | Semua jari terbuka |
| MULAI | Jempol & Kelingking terbuka |

---

## 5. Kesimpulan

- Sistem permainan suit Jepang dua pemain berbasis deteksi gestur tangan berhasil dibangun secara real-time menggunakan Python, OpenCV, dan MediaPipe.
- Algoritma deteksi 21 landmark tangan bekerja efektif dalam membedakan gestur BATU, GUNTING, dan KERTAS secara simultan untuk Player 1 dan Player 2.
- Interaksi bebas sentuhan (touchless) dengan umpan balik visual dan audio sangat ideal dan menarik untuk pameran interaktif.
