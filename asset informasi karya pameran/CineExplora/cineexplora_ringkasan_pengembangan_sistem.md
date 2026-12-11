# CineExplora: Sistem Informasi dan Eksplorasi Katalog Film Berbasis Web Terintegrasi TMDB API

> **Ringkasan Pengembangan Sistem Informasi** · Tugas Ujian Akhir Semester (UAS) Pemrograman Web · Universitas Selamat Sri

---

## 1. Identitas

### Penulis & Pengembang

| Atribut | Keterangan |
| :--- | :--- |
| **Nama** | Moh Arif Kurnia Rahman |
| **NIM** | 20124016 |
| **Program Studi** | Teknik Informatika (Fakultas Komputer dan Desain) |
| **Perguruan Tinggi** | Universitas Selamat Sri |
| **Email** | kmoharif@gmail.com |

### Konteks dan Produk Sistem

| Atribut | Keterangan |
| :--- | :--- |
| **Konteks Pengembangan** | Proyek Mandiri — Tugas Ujian Akhir Semester (UAS) Mata Kuliah Pemrograman Web |
| **Nama Sistem** | CineExplora, Platform Informasi dan Pencarian Katalog Film Berbasis Web |
| **Alamat Situs Publik** | [https://uas-pem-web-eight.vercel.app/](https://uas-pem-web-eight.vercel.app/) |
| **Repositori GitHub** | [https://github.com/KurniaRahman412/CineExplora](https://github.com/KurniaRahman412/CineExplora) |

---

## 2. Latar Belakang

Beberapa hal yang melatarbelakangi pengembangan aplikasi web **CineExplora** adalah sebagai berikut:

* Pertumbuhan industri perfilman dan hiburan digital menghasilkan ribuan judul film baru setiap tahunnya. Penonton dari berbagai kalangan—mulai dari remaja, mahasiswa, hingga masyarakat umum—sering menghadapi kesulitan untuk menelusuri referensi tontonan secara cepat berdasarkan tingkat popularitas, rilis terbaru, maupun peringkat penilaian tertinggi dalam satu wadah yang ringkas.
* Informasi pendukung sebelum menonton, seperti sinopsis berbahasa Indonesia, skor rating, kategori genre, anggaran produksi (*budget*), status penayangan, serta cuplikan resmi (*trailer*), umumnya tersebar di berbagai platform yang memiliki antarmuka padat atau mengharuskan pengguna membuat akun terlebih dahulu.
* Dalam pembelajaran pengembangan aplikasi web modern, pemanfaatan *Application Programming Interface* (API) eksternal melalui arsitektur *backend* ringan menjadi solusi efektif untuk menyajikan jutaan data dinamis secara *real-time* tanpa membebani server dengan penyimpanan metadata media secara manual.
* Berdasarkan kondisi tersebut sekaligus sebagai pemenuhan tugas Ujian Akhir Semester (UAS) mata kuliah Pemrograman Web, dikembangkanlah **CineExplora**, sebuah platform eksplorasi dan pencarian informasi film berbasis web yang dapat diakses publik tanpa registrasi melalui integrasi **Express.js** dan **The Movie Database (TMDB) API**.

---

## 3. Tujuan dan Manfaat

### Tujuan
1. Merancang dan membangun situs web informasi serta katalog pencarian film (**CineExplora**) yang responsif dan dapat dibuka secara publik tanpa memerlukan pendaftaran akun.
2. Mengintegrasikan server *backend* berbasis **Express.js** dengan **TMDB API v3** untuk menyajikan katalog film berdasarkan kategori (*Populer*, *Terbaru*, dan *Rating Tertinggi*) serta pencarian judul film secara *real-time*.
3. Menyediakan halaman detail film terstruktur yang menampilkan sinopsis berbahasa Indonesia, poster resmi, rating pengguna, genre, status rilis, anggaran produksi, skor popularitas, serta pemutar video *trailer* resmi dari YouTube.
4. Menerapkan alur pengelolaan kode sumber menggunakan Git/GitHub dan publikasi aplikasi web secara daring melalui platform *cloud hosting* Vercel.

### Manfaat
* **Bagi penonton dan masyarakat umum (remaja hingga dewasa):** Memperoleh akses cepat, gratis, dan bebas registrasi untuk mencari informasi film, membaca sinopsis berbahasa Indonesia, memeriksa rating, serta menonton *trailer* resmi dari perangkat ponsel, tablet, maupun komputer.
* **Bagi pengembang dan mahasiswa:** Menjadi sarana penerapan nyata konsep pemrograman web modern, konsumsi REST API eksternal (TMDB API), perutean server menggunakan Express.js, serta praktik *deployment* proyek ke Vercel.
* **Bagi pengembangan keilmuan:** Menjadi dokumentasi rancangan dan implementasi sistem informasi katalog media berbasis *API-driven web application* yang dapat dijadikan referensi pada pengembangan aplikasi sejenis.

---

## 4. Metode Pengembangan

Pengembangan **CineExplora** dilaksanakan secara bertahap mengikuti alur siklus pengembangan perangkat lunak (*Software Development Life Cycle*), dimulai dari analisis kebutuhan layanan hingga evaluasi publikasi daring.

### Tabel 1. Tahapan pengembangan sistem CineExplora

| No | Tahap | Kegiatan | Keluaran |
| :---: | :--- | :--- | :--- |
| 1 | Studi literatur dan analisis kebutuhan | Mengkaji dokumentasi TMDB API v3 dan ketentuan tugas UAS Pemrograman Web; merumuskan fitur pencarian, kategori, detail, dan *trailer*. | Spesifikasi fitur & daftar *endpoint* API |
| 2 | Perancangan sistem dan antarmuka | Merancang arsitektur aliran data antara antarmuka klien, server Express.js, dan TMDB API, serta menyusun tata letak *dark-mode* responsif. | Diagram alur sistem & rancangan UI |
| 3 | Implementasi kode program | Membangun antarmuka menggunakan HTML, CSS, dan JavaScript serta menghubungkan *endpoint* Express.js ke TMDB API dan YouTube Embed. | Aplikasi web CineExplora |
| 4 | Pengujian dan *deployment* | Menguji pencarian judul, pergantian kategori, pemuatan detail, serta pemutaran *trailer* di berbagai layar, lalu memublikasikan ke Vercel. | Aplikasi aktif publik & hasil uji |
| 5 | Evaluasi dan pemeliharaan | Memeriksa stabilitas akses URL publik, pengelolaan konfigurasi API key, serta kelengkapan kode pada repositori GitHub. | Situs publik & repositori GitHub |

### Tabel 2. Teknologi yang digunakan dalam pengembangan CineExplora

| Komponen | Teknologi | Fungsi |
| :--- | :--- | :--- |
| **Backend dan server** | Node.js, Express.js | Menangani perutean (*routing*) aplikasi, komunikasi HTTP ke TMDB API, dan penyajian halaman web. |
| **Penyedia data (API)** | The Movie Database (TMDB) API v3 | Menyediakan katalog film, pencarian judul, poster, sinopsis bahasa Indonesia, rating, *budget*, dan kunci video. |
| **Antarmuka (Frontend)** | HTML5, CSS3, JavaScript (ES6+) | Membangun tampilan beranda *dark-mode* responsif, bilah pencarian, tombol kategori, dan kartu film. |
| **Pemutar video** | YouTube Embed Player (`iframe`) | Menampilkan cuplikan resmi (*official trailer*) film langsung di dalam halaman detail. |
| **Kontrol versi & hosting** | Git, GitHub, Vercel | Pengelolaan kode sumber pada repositori GitHub dan *deployment* otomatis ke server publik HTTPS. |

### Arsitektur Sistem

![Gambar 1. Gambaran umum arsitektur sistem CineExplora](gambar1_arsitektur_sistem.png)
*Gambar 1. Gambaran umum arsitektur sistem CineExplora*

> **Ringkasan Alur Arsitektur:**
> * **Pengunjung Publik** (akses bebas tanpa registrasi) & **Repositori/Deployment** (GitHub CI/CD ke Vercel Cloud) terhubung ke **Aplikasi Web CineExplora (Express.js & HTML/CSS/JS)**.
> * Aplikasi Web berkomunikasi dengan **TMDB API v3** (metadata, sinopsis ID, rating), **YouTube Embed** (pemutar *trailer*), dan **Vercel Hosting** (server publik HTTPS aktif 24/7).

---

## 5. Hasil dan Pembahasan

### Hasil Implementasi

#### Tabel 3. Fitur yang berhasil diimplementasikan pada CineExplora

| Komponen | Hasil Implementasi |
| :--- | :--- |
| **Halaman beranda publik** | Antarmuka bertema gelap (*dark mode*) responsif dengan tajuk **CineExplora**, subjudul *"Temukan jutaan film dan acara TV terbaik"*, bilah pencarian, dan kisi (*grid*) kartu poster film. |
| **Filter kategori katalog** | Tiga tombol navigasi kategori utama yaitu **Populer**, **Terbaru**, dan **Rating Tertinggi** yang memperbarui daftar kartu film secara dinamis beserta indikator total jumlah film (misalnya 11.486 film). |
| **Pencarian judul film** | Kolom pencarian interaktif (*"Ketik judul film favoritmu..."*) dengan tombol **Cari** untuk menelusuri judul film tertentu langsung dari basis data TMDB. |
| **Halaman detail film** | Tampilan informasi terperinci ketika kartu film diklik, memuat tombol navigasi kembali (*Detail Film*), poster mini, skor rating pengguna (misalnya `8.0 / 10`), sinopsis berbahasa Indonesia, serta kartu ringkasan **Tipe**, **Status** rilis, **Budget** produksi, skor **Popularitas**, dan **Genre**. |
| **Pemutar trailer terintegrasi** | Pemutar video YouTube tersemat (*embedded iframe*) pada bagian atas halaman detail yang memutar cuplikan resmi (*Official Trailer*) film terkait tanpa meninggalkan halaman situs. |

#### Diagram Alur Sistem

![Gambar 2. Alur penggunaan sistem CineExplora oleh pengunjung](gambar2_alur_penggunaan.png)
*Gambar 2. Alur penggunaan sistem CineExplora oleh pengunjung*

![Gambar 3. Alur pemrosesan permintaan data melalui Express.js dan TMDB API](gambar3_alur_pemrosesan_data.png)
*Gambar 3. Alur pemrosesan permintaan data melalui Express.js dan TMDB API*

### Tangkapan Layar Antarmuka Aplikasi

![Gambar 4. Tampilan halaman beranda CineExplora dengan bilah pencarian dan filter kategori Rating Tertinggi](gambar4_beranda.png)
*Gambar 4. Tampilan halaman beranda CineExplora dengan bilah pencarian dan filter kategori Rating Tertinggi*

| Pemutar Trailer Resmi | Informasi Sinopsis & Metadata |
| :---: | :---: |
| ![Gambar 5a. Pemutar trailer resmi YouTube pada halaman detail film](gambar5a_trailer.png) | ![Gambar 5b. Informasi sinopsis berbahasa Indonesia, rating, dan metadata film](gambar5b_detail_sinopsis.png) |
| *Gambar 5a. Pemutar trailer resmi YouTube pada halaman detail film* | *Gambar 5b. Informasi sinopsis berbahasa Indonesia, rating, dan metadata film* |

### Hasil Pengujian

Pengujian fungsional dilakukan secara langsung (*blackbox testing*) pada alamat situs yang telah di-*deploy* ke Vercel ([https://uas-pem-web-eight.vercel.app/](https://uas-pem-web-eight.vercel.app/)) melalui peramban desktop dan seluler untuk memastikan seluruh fitur utama berjalan sesuai rancangan.

#### Tabel 4. Ringkasan hasil pengujian fungsional sistem CineExplora

| Area Uji | Cakupan Skenario Pengujian | Hasil |
| :--- | :--- | :---: |
| **Akses beranda publik** | Membuka URL `https://uas-pem-web-eight.vercel.app/` tanpa login; memuat tata letak utama dan daftar film awal. | **Berhasil** |
| **Filter kategori katalog** | Berpindah antar-tab kategori *Populer*, *Terbaru*, dan *Rating Tertinggi* serta memverifikasi pembaruan kartu film. | **Berhasil** |
| **Pencarian judul film** | Memasukkan kata kunci judul film pada kolom pencarian, menekan tombol **Cari**, dan menampilkan hasil relevan. | **Berhasil** |
| **Halaman detail film** | Memilih kartu film untuk menampilkan poster, rating, sinopsis bahasa Indonesia, *budget*, popularitas, dan genre. | **Berhasil** |
| **Trailer & responsivitas** | Memutar video *trailer* YouTube tersemat dan menguji penyesuaian tampilan kisi kartu pada layar desktop maupun ponsel. | **Berhasil** |

### Pembahasan
* **Arsitektur berbasis API eksternal:** Integrasi Express.js dengan TMDB API v3 memungkinkan CineExplora mengakses jutaan katalog film dan acara televisi secara langsung tanpa memerlukan manajemen basis data film lokal yang besar.
* **Antarmuka *dark-mode* yang intuitif:** Penggunaan tema gelap dengan kontras tinggi pada tombol kategori aktif dan kartu poster membuat pengguna dapat memindai pilihan film dengan nyaman baik pada layar komputer maupun perangkat seluler.
* **Lokalisasi informasi dan cuplikan resmi:** Penyajian sinopsis berbahasa Indonesia yang dipadukan dengan informasi rating, *budget* produksi, dan pemutar *trailer* YouTube tersemat membantu pengguna mengevaluasi kelayakan tontonan dalam satu halaman.
* **Publikasi *cloud* melalui Vercel:** Penghubungan repositori GitHub ke Vercel menyediakan akses HTTPS publik yang cepat serta mempermudah pembaruan kode program secara berkelanjutan.

### Keterbatasan dan Saran
* Kelengkapan sinopsis berbahasa Indonesia dan ketersediaan video *trailer* bergantung pada metadata yang tersedia di server TMDB API untuk masing-masing judul film.
* Aplikasi saat ini dirancang sebagai portal informasi publik bersifat baca-saja (*read-only*) tanpa sistem akun pengguna sehingga belum mendukung penyimpanan daftar tontonan pribadi (*watchlist*) di sisi server.
* Pada pengembangan selanjutnya, disarankan menambahkan filter lanjutan berdasarkan genre dan tahun rilis, navigasi halaman (*pagination*) untuk menelusuri seluruh hasil katalog, serta fitur daftar favorit berbasis `LocalStorage`.

---

## 6. Kesimpulan

1. Aplikasi web **CineExplora** berhasil dirancang dan dibangun sebagai sistem informasi dan eksplorasi katalog film berbasis web untuk memenuhi tugas Ujian Akhir Semester (UAS) mata kuliah Pemrograman Web.
2. Sistem mengintegrasikan antarmuka HTML, CSS, dan JavaScript dengan server Express.js serta TMDB API v3 untuk menyediakan pencarian judul film, filter kategori (*Populer*, *Terbaru*, *Rating Tertinggi*), detail metadata lengkap, sinopsis berbahasa Indonesia, dan pemutar *trailer* YouTube.
3. Hasil pengujian fungsional menunjukkan seluruh fitur utama berjalan dengan baik dan dapat diakses secara publik tanpa registrasi melalui alamat [https://uas-pem-web-eight.vercel.app/](https://uas-pem-web-eight.vercel.app/).
4. Pengembangan lanjutan dapat difokuskan pada penambahan filter multi-kriteria (genre dan tahun), paginasi katalog, serta penyimpanan daftar film favorit pengguna.

---

## 7. Akses Sistem

Pindai kode QR atau buka tautan berikut untuk mengakses aplikasi web **CineExplora**:

* **QR Code Akses:** ![QR Code CineExplora](qr_code_cineexplora.png)
* **Alamat Situs Publik:** [https://uas-pem-web-eight.vercel.app/](https://uas-pem-web-eight.vercel.app/)
* **Repositori GitHub:** [https://github.com/KurniaRahman412/CineExplora](https://github.com/KurniaRahman412/CineExplora)

> *Catatan: Situs dapat dibuka secara publik tanpa memerlukan registrasi atau akun pengguna.*

---

## 8. Referensi

* Express.js Documentation. (n.d.). *Express — Node.js web application framework*. [https://expressjs.com/](https://expressjs.com/)
* MDN Web Docs. (n.d.). *HTML, CSS, and JavaScript web technology documentation*. Mozilla Foundation. [https://developer.mozilla.org/](https://developer.mozilla.org/)
* Sommerville, I. (2016). *Software engineering* (10th ed.). Pearson.
* The Movie Database (TMDB). (n.d.). *TMDB API v3 developer documentation*. [https://developer.themoviedb.org/docs](https://developer.themoviedb.org/docs)
* Vercel Inc. (n.d.). *Vercel cloud deployment and hosting documentation*. [https://vercel.com/docs](https://vercel.com/docs)

### Tautan Terkait
* **Aplikasi Web CineExplora (Vercel):** [https://uas-pem-web-eight.vercel.app/](https://uas-pem-web-eight.vercel.app/)
* **Repositori Kode Sumber (GitHub):** [https://github.com/KurniaRahman412/CineExplora](https://github.com/KurniaRahman412/CineExplora)
* **Sumber Data Katalog Film (TMDB):** [https://www.themoviedb.org/](https://www.themoviedb.org/)