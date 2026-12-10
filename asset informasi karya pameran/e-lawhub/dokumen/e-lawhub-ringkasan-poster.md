# E-LAWHUB: Sistem Pusat Integrasi dan Akses Dokumen Hukum Pemilu Berbasis Web pada Bawaslu Kabupaten Kendal

*Ringkasan pengembangan sistem informasi · Bawaslu Kabupaten Kendal*

## 1. Identitas

### Penulis & Pengembang

| Atribut | Keterangan |
| --- | --- |
| Nama | M. Andhika Tegar Firmansyah |
| NIM | 20123010 |
| Program studi | Teknik Informatika |
| Email | maspineapple2@gmail.com |

### Lokasi dan Produk

| Atribut | Keterangan |
| --- | --- |
| Instansi | Bawaslu Kabupaten Kendal |
| Nama sistem | E-LAWHUB, Pusat Integrasi dan Akses Dokumen Hukum Pemilu |
| Alamat situs | https://e-lawhub.site.je |

## 2. Latar Belakang

Beberapa hal yang melatarbelakangi pengembangan E-LAWHUB adalah sebagai berikut:

Keterbukaan informasi publik, sebagaimana diatur dalam Undang-Undang Nomor 14 Tahun 2008, mendorong badan publik menyediakan layanan informasi yang mudah diakses. Situs web yang dapat dibuka tanpa registrasi dan nyaman di perangkat seluler menjadi sarana yang sesuai.

Karena itu dikembangkan E-LAWHUB, pusat referensi digital yang mengelompokkan dokumen menurut 17 tahapan Pemilu dan 13 tahapan Pemilihan serta mengarahkan pengguna ke sumber resmi, yaitu JDIH atau arsip PDF Bawaslu Kabupaten Kendal.

## 3. Tujuan dan Manfaat

- **Bagi Bawaslu Kabupaten Kendal:** memiliki pusat layanan informasi hukum yang terpadu, transparan, dan mudah diperbarui oleh pengelola sendiri.
- **Bagi pengembangan keilmuan:** menjadi dokumentasi rancangan dan implementasi sistem informasi berbasis PHP native yang dapat dijadikan referensi untuk sistem sejenis.

## 4. Metode Pengembangan

Pengembangan dilakukan secara bertahap mengikuti siklus pengembangan perangkat lunak, dimulai dari penyusunan kebutuhan hingga evaluasi layanan.

**Tabel 1. Tahapan pengembangan**

| No | Tahap | Kegiatan | Keluaran |
| --- | --- | --- | --- |
| 1 | Studi literatur dan analisis kebutuhan | Menelaah regulasi dan kebutuhan layanan; menyusun dokumen kebutuhan produk (PRD) berisi fitur publik, admin, dan survei. | Dokumen PRD |
| 2 | Perancangan | Merancang alur sistem, skema basis data, dan antarmuka landing page. | Flowchart, skema basis data, desain halaman |
| 3 | Implementasi | Pengkodean bertahap per fase menggunakan PHP native dan MySQL; penambahan fitur berdasarkan masukan. | Aplikasi web E-LAWHUB |
| 4 | Pengujian | Uji fungsional otomatis dari ujung ke ujung, pemeriksaan keamanan dasar, dan uji tampilan di ponsel. | Hasil uji (Tabel 4) |
| 5 | Evaluasi dan pemeliharaan | Survei layanan kepada pengguna, pencadangan data, dan pembaruan konten. | Umpan balik survei |

**Tabel 2. Teknologi yang digunakan**

| Komponen | Teknologi | Fungsi |
| --- | --- | --- |
| Aplikasi dan server | PHP 8 native, Apache | Logika aplikasi publik dan panel admin |
| Basis data | MySQL / MariaDB (PDO) | Dokumen, tahapan, informasi, survei, pengunjung, log |
| Antarmuka | HTML, CSS, Bootstrap 5, JavaScript | Tampilan responsif di ponsel, tablet, dan komputer |
| Penyimpanan berkas | Google Drive API; folder lokal | PDF dokumen hukum (Drive); PDF SK dan Guideline (lokal) |
| Video panduan | YouTube (tanpa cookie) | Pemutar baru dimuat saat gambar pratinjau diklik |

*Gambar 1. Gambaran umum sistem E-LAWHUB*

## 5. Hasil dan Pembahasan

### Pembahasan

- **Satu landing page** mempermudah pengguna karena seluruh layanan dapat dijangkau lewat satu halaman dan satu menu, tanpa berpindah-pindah halaman.
- **Pemisahan status terbit dan draft** menjaga mutu data: dokumen yang belum lengkap atau belum diverifikasi tidak terlihat publik sampai pengelola menerbitkannya.
- **Rujukan ke sumber resmi.** E-LAWHUB berfungsi sebagai pintu penelusuran dan mengarahkan pengguna ke JDIH dan arsip Bawaslu; kepastian status berlaku suatu regulasi tetap harus dipastikan pada sumber resmi tersebut.

### Catatan Pengujian dan Operasional

- Pengujian di atas bersifat fungsional. Uji penerimaan oleh pengguna sebenarnya dan analisis hasil survei layanan perlu dilakukan setelah situs dipublikasikan.
- Jumlah pengunjung merupakan perkiraan berdasarkan perangkat unik dan bukan angka audit.
- Folder berkas unggahan perlu dicadangkan bersama basis data secara berkala.

## 6. Kesimpulan

E-LAWHUB berhasil dibangun sebagai situs pusat referensi dokumen hukum kepemiluan Bawaslu Kabupaten Kendal yang mengelompokkan dokumen menurut 17 tahapan Pemilu dan 13 tahapan Pemilihan.

Sistem menyediakan layanan publik tanpa registrasi (penelusuran, pencarian, informasi layanan, video panduan, survei, dan kontak) serta panel admin untuk mengelola seluruh konten.

Seluruh 166 skenario uji fungsional otomatis lulus, dengan penerapan keamanan dasar dan perlindungan data pribadi pada survei.

Sistem dapat diakses publik pada https://e-lawhub.site.je. Tahap berikutnya adalah uji Google Drive dengan akun instansi, uji penerimaan pengguna, dan evaluasi berdasarkan hasil survei layanan.

## 7. Akses Sistem

- Tautan resmi: https://e-lawhub.site.je
