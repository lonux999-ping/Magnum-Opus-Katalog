# Rancang Bangun Permainan Suit Jepang (Batu-Gunting-Kertas) Dua Pemain Berbasis Deteksi Gestur Tangan Menggunakan MediaPipe dan OpenCV

*Penjelasan Proyek Sistem untuk Pameran*

## A. Latar Belakang

Suit Jepang atau permainan batu-gunting-kertas adalah permainan tangan sederhana yang dikenal hampir di semua kalangan. Permainan ini biasa dimainkan oleh dua orang yang menunjukkan salah satu dari tiga bentuk tangan secara bersamaan, lalu pemenangnya ditentukan berdasarkan aturan: batu mengalahkan gunting, gunting mengalahkan kertas, dan kertas mengalahkan batu. Karena aturannya mudah dipahami, permainan ini sering dipakai untuk mengundi atau mengambil keputusan secara adil.

Perkembangan kecerdasan buatan, khususnya computer vision, memungkinkan komputer mengenali bentuk tangan manusia hanya melalui kamera biasa tanpa sensor tambahan. Salah satu pustaka yang banyak digunakan adalah MediaPipe Hands, yang mampu menemukan titik-titik penting pada tangan (landmark) secara real time. Dipadukan dengan OpenCV untuk menangkap dan menampilkan video, pengenalan gestur tangan dapat dibuat dengan perangkat yang sederhana.

Teknologi ini menarik untuk diperkenalkan kepada masyarakat dalam bentuk permainan, sebab pengunjung dapat langsung merasakan cara kerja AI tanpa menyentuh perangkat apa pun. Oleh karena itu, proyek ini membuat sistem permainan suit Jepang yang mengenali gestur tangan melalui kamera, dapat dimainkan oleh dua orang sekaligus dalam satu kali jalan, dan memberi umpan balik berupa tampilan serta suara. Setiap ronde dimulai dengan gestur khusus yang diikuti hitung mundur, sehingga permainan berjalan teratur dan cocok ditampilkan dalam pameran.

## B. Tujuan dan Manfaat

### 1. Tujuan

- Merancang sistem yang dapat mengenali gestur tangan batu, gunting, dan kertas secara real time melalui kamera.
- Membuat sistem yang dapat digunakan dua pemain dalam satu kali jalan sesuai aturan suit Jepang.
- Menyediakan gestur khusus (ibu jari dan kelingking terbuka) untuk memulai setiap ronde, yang diikuti hitung mundur sebelum gestur pemain dinilai.
- Memberikan umpan balik langsung kepada pemain berupa label gestur pada layar dan suara yang sesuai dengan gestur yang terdeteksi.
- Menyajikan sistem sebagai karya yang dapat didemonstrasikan dan dimainkan langsung oleh pengunjung pameran.

### 2. Manfaat

- **Bagi pengunjung pameran:** mendapat pengalaman interaktif dan mengenal penerapan AI dalam bentuk permainan yang mudah dipahami.
- **Bagi pengembang:** menjadi sarana belajar computer vision, pengolahan video, dan pembuatan sistem interaktif berbasis Python.
- **Bagi pengembangan selanjutnya:** menjadi dasar untuk antarmuka tanpa sentuhan (touchless) atau permainan edukasi berbasis gestur tangan.

## C. Metode Penelitian

Penelitian ini menggunakan metode perancangan dan pengembangan sistem (rancang bangun) dengan tahapan sebagai berikut:

1. **Studi literatur dan analisis kebutuhan.** Mempelajari aturan suit Jepang serta cara kerja MediaPipe Hands dan OpenCV, lalu menentukan kebutuhan sistem: kamera, deteksi dua tangan, pengenalan tiga gestur, dan umpan balik suara.
2. **Perancangan.** Menyusun alur kerja sistem, aturan pengenalan gestur dari posisi ujung jari, alur ronde permainan (gestur mulai dan hitung mundur), serta aturan penentuan pemenang untuk dua pemain.
3. **Implementasi.** Menuliskan program dengan bahasa Python menggunakan pustaka OpenCV untuk kamera dan tampilan, MediaPipe untuk deteksi tangan, playsound untuk suara, dan threading agar pemutaran suara tidak menghentikan video.
4. **Pengujian.** Menjalankan sistem dan mengamati apakah gestur batu, gunting, dan kertas dikenali dengan benar. Pengujian dilakukan pada kondisi yang disyaratkan, yaitu cahaya terang dan pola tangan terlihat jelas di kamera.
5. **Evaluasi.** Menilai hasil pengujian, mencatat kekurangan, dan menentukan perbaikan yang diperlukan.

### Alat dan Bahan

- **Perangkat keras:** laptop atau komputer dengan webcam.
- **Perangkat lunak:** Python, OpenCV (cv2), MediaPipe, dan playsound.
- **Berkas suara:** `batu.mp3`, `gunting.mp3`, dan `kertas.mp3`.

### Alur Kerja Sistem

1. Kamera menangkap gambar (frame) secara terus-menerus.
2. Frame diubah dari format BGR ke RGB, lalu diproses MediaPipe untuk mendeteksi tangan dan 21 titik landmark pada tiap tangan.
3. Sistem menunggu gestur mulai, yaitu ibu jari dan kelingking terbuka. Selama gestur ini belum ditunjukkan, permainan tidak berjalan.
4. Setelah gestur mulai terdeteksi, hitung mundur tampil di layar.
5. Ketika hitung mundur selesai, posisi ujung jempol, telunjuk, jari tengah, jari manis, dan kelingking dibandingkan untuk menentukan gestur kedua pemain, lalu gestur dinilai.
6. Gestur ditampilkan pada layar, suara yang sesuai diputar, dan hasil kedua gestur dibandingkan menurut aturan suit Jepang untuk menentukan pemenang.
7. Untuk ronde berikutnya, gestur mulai harus ditunjukkan lagi. Proses berulang sampai pengguna menekan tombol `q` untuk keluar.

## D. Kesimpulan

Berdasarkan perancangan dan implementasi yang dilakukan, dapat disimpulkan bahwa permainan suit Jepang berbasis deteksi gestur tangan dapat dibangun dengan Python, OpenCV, dan MediaPipe menggunakan satu kamera biasa. Sistem mengenali tiga gestur, yaitu batu, gunting, dan kertas, dari perbandingan posisi ujung jempol dengan ujung keempat jari lainnya, kemudian menampilkan label gestur dan memutar suara yang sesuai.

Sistem dirancang untuk dimainkan dua orang dalam satu kali jalan. Setiap ronde dimulai dengan gestur ibu jari dan kelingking terbuka, dilanjutkan hitung mundur, lalu gestur kedua pemain dinilai dan dibandingkan menurut aturan suit Jepang. Ronde berikutnya hanya berjalan setelah gestur mulai ditunjukkan kembali. Agar gestur terbaca dengan baik, sistem memerlukan cahaya yang terang dan pola tangan yang terlihat jelas di kamera. Sistem ini cocok untuk didemonstrasikan di pameran karena mudah dimainkan, interaktif, dan tidak memerlukan sentuhan pada perangkat.

## E. Hasil Pembahasan

### 1. Pengenalan Gestur

MediaPipe Hands mengembalikan koordinat setiap titik tangan. Pada program, pengenalan gestur dilakukan dengan membandingkan koordinat vertikal (y) ujung jempol dengan ujung keempat jari lainnya. Pada citra, nilai y yang lebih kecil berarti posisi yang lebih tinggi pada layar. Aturan ketiga gestur permainan dirangkum pada Tabel 1, bersama gestur mulai yang ditambahkan pada rancangan.

**Tabel 1. Aturan pengenalan gestur**

| Gestur | Kondisi |
| --- | --- |
| **BATU** | Ujung jempol lebih tinggi daripada ujung telunjuk, jari tengah, jari manis, dan kelingking (jari-jari tergenggam). |
| **KERTAS** | Ujung jempol lebih rendah daripada ujung keempat jari (semua jari terbuka ke atas). |
| **GUNTING** | Ujung jempol lebih rendah daripada telunjuk dan jari tengah, tetapi lebih tinggi daripada jari manis dan kelingking (telunjuk dan jari tengah terbuka, dua jari lain tertekuk). |
| **MULAI** | Ibu jari dan kelingking terbuka (terentang), sedangkan telunjuk, jari tengah, dan jari manis tertekuk. Gestur ini hanya dipakai sebagai pemicu ronde, bukan sebagai pilihan permainan. |
| **Tidak diketahui** | Bentuk tangan yang tidak memenuhi kondisi di atas ditampilkan sebagai "Gesture Tidak Diketahui". |

### 2. Umpan Balik Tampilan dan Suara

Setiap tangan yang terdeteksi digambar garis kerangkanya pada layar dan label gestur ditampilkan sebagai teks. Suara hanya diputar ketika gestur berubah dari gestur sebelumnya, sehingga suara tidak terulang terus-menerus selama tangan diam. Pemutaran suara dijalankan pada thread terpisah agar tampilan video tetap lancar.

### 3. Gestur Mulai, Hitung Mundur, dan Alur Ronde

Agar kedua pemain menunjukkan gestur pada saat yang bersamaan, setiap ronde dimulai dengan gestur mulai, yaitu ibu jari dan kelingking terbuka. Setelah gestur ini terdeteksi, hitung mundur ditampilkan di layar dan gestur pemain baru dinilai ketika hitung mundur selesai. Gestur yang ditunjukkan sebelum hitung mundur selesai tidak dihitung. Setelah hasil ditampilkan, ronde berikutnya tidak berjalan otomatis: gestur mulai harus ditunjukkan lagi. Tahapan ini dirangkum pada Tabel 2.

**Tabel 2. Tahapan setiap ronde**

| Tahap | Yang terjadi | Syarat lanjut ke tahap berikutnya |
| --- | --- | --- |
| **Menunggu** | Layar menunggu gestur mulai. | Gestur mulai terdeteksi. |
| **Hitung mundur** | Angka hitung mundur tampil di layar. | Hitung mundur selesai. |
| **Penilaian** | Gestur kedua pemain dibaca dan dibandingkan. | Hasil ditentukan. |
| **Hasil** | Pemenang atau seri ditampilkan beserta suara gestur. | Kembali ke tahap Menunggu; gestur mulai harus ditunjukkan lagi. |

### 4. Penentuan Pemenang untuk Dua Pemain

MediaPipe Hands dapat mendeteksi dua tangan sekaligus, sehingga dua pemain dapat bermain di depan satu kamera. Pada rancangan, tangan pemain 1 berada di sisi kiri layar dan tangan pemain 2 di sisi kanan. Setelah kedua gestur terbaca, hasilnya dibandingkan menurut aturan pada Tabel 3.

**Tabel 3. Aturan penentuan hasil permainan**

| Pemain 1 | Pemain 2 | Hasil |
| --- | --- | --- |
| Batu | Gunting | Pemain 1 menang |
| Gunting | Kertas | Pemain 1 menang |
| Kertas | Batu | Pemain 1 menang |
| Gunting | Batu | Pemain 2 menang |
| Kertas | Gunting | Pemain 2 menang |
| Batu | Kertas | Pemain 2 menang |
| Batu / Gunting / Kertas | Gestur yang sama | Seri |

### 5. Kondisi Penggunaan

Sistem bekerja baik bila digunakan pada ruangan dengan cahaya terang dan tangan pemain terlihat jelas oleh kamera. Cahaya yang kurang atau jari yang tertutup membuat titik landmark sulit ditemukan, sehingga gestur dapat gagal terbaca atau terbaca keliru. Hal yang sama berlaku untuk gestur mulai, yang membutuhkan ibu jari dan kelingking terlihat jelas. Untuk pameran, kamera sebaiknya diposisikan sehingga kedua tangan terlihat penuh tanpa saling menutupi.

### 6. Keterbatasan dan Pengembangan

- Karena aturan pengenalan memakai perbandingan posisi vertikal, tangan perlu ditunjukkan dengan jari mengarah ke atas dan menghadap kamera. Tangan yang dimiringkan atau dibalik dapat menghasilkan gestur yang salah.
- Gestur mulai harus berbeda jelas dari batu, gunting, dan kertas agar tidak tertukar. Ibu jari dan kelingking juga perlu terlihat penuh oleh kamera supaya terbaca.
- Label gestur sebaiknya ditampilkan pada posisi berbeda untuk tiap tangan agar tulisan kedua pemain tidak saling menumpuk.
