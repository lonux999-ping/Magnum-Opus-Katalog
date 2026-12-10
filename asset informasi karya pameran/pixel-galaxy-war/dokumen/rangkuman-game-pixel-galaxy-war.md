# PIXEL GALAXY WAR

*Rangkuman Konsep, Gameplay, Fitur, dan Teknologi*

> **GAMBARAN SINGKAT**
> Pixel Galaxy War merupakan game arcade tembak-menembak 2D bertema luar angkasa. Pemain mengendalikan sebuah pesawat untuk menghindari serangan musuh sekaligus menembakkan peluru guna memperoleh skor. Permainan ditampilkan dalam mode layar penuh dengan informasi skor dan nyawa.

# 1. Tujuan dan Konsep Permainan

Game ini mengusung konsep pertarungan pesawat di luar angkasa. Pemain harus menjaga pesawat tetap aman dengan menghindari pesawat musuh, UFO, dan proyektil yang ditembakkan lawan. Di sisi lain, pemain perlu menyerang musuh untuk mengumpulkan skor. Permainan berakhir ketika seluruh nyawa pemain habis.

# 2. Alur dan Cara Bermain

1. Permainan dimulai dari layar awal. Tekan Enter untuk memulai.

2. Pemain memulai permainan dengan 4 nyawa.

3. Gerakkan pesawat untuk menghindari pesawat musuh, UFO, dan peluru lawan.

4. Tembakkan peluru ke arah musuh untuk memperoleh skor. Musuh biasa dan UFO memiliki ambang hit yang berbeda sebelum skor bertambah.

5. Setiap tabrakan atau terkena peluru musuh akan mengurangi nyawa.

6. Ketika nyawa habis, permainan masuk ke kondisi game over. Setelah efek suara game over selesai, musik sedih akan diputar.

# 3. Kontrol Permainan

| Tombol / Input | Fungsi |
| --- | --- |
| Enter | Memulai permainan dari layar awal atau kembali ke layar awal dari layar game over. |
| Tombol panah | Menggerakkan pesawat menggunakan keyboard. |
| Mouse | Menggerakkan pesawat dengan mengikuti posisi kursor. |
| Tombol selain panah dan Spasi | Menembakkan peluru. |
| Spasi | Menjeda atau melanjutkan permainan. |
| Escape | Keluar dari game. |

Pengaturan metode kendali: game dimulai dengan kontrol mouse. Menekan tombol panah akan mengalihkan kendali ke keyboard, sedangkan menggerakkan mouse akan mengembalikan kendali ke mouse.

# 4. Fitur Utama

- **Musuh dan UFO:** Sepuluh pesawat musuh bergerak turun dan menembakkan peluru. Satu UFO bergerak melintasi layar dan juga dapat menembak.

- **Lingkungan luar angkasa:** Latar bintang dan partikel bergerak untuk menciptakan kesan pesawat melaju di luar angkasa.

- **Sistem permainan:** Tersedia peluru pemain dan musuh, deteksi tabrakan, sistem skor, sistem nyawa, serta animasi ledakan.

- **Audio:** Efek suara dan musik digunakan pada layar awal, saat permainan berlangsung, dan pada kondisi game over.

- **Tampilan informasi:** Game berjalan dalam mode layar penuh serta menampilkan skor dan jumlah nyawa pemain.

# 5. Teknologi yang Digunakan

Pixel Galaxy War dikembangkan menggunakan Python sebagai bahasa pemrograman dan Pygame sebagai library utama untuk membangun tampilan serta mekanisme permainan.

| Library / Modul | Kegunaan |
| --- | --- |
| pygame.display | Mengelola jendela game dan tampilan layar penuh. |
| pygame.event dan pygame.key | Membaca input keyboard, mouse, dan event permainan. |
| pygame.sprite | Mengelola objek pemain, musuh, peluru, dan efek. |
| pygame.image dan pygame.transform | Memuat gambar serta mengubah ukuran aset visual. |
| pygame.mixer | Memutar efek suara dan musik. |
| pygame.time.Clock | Mengatur laju permainan hingga 60 frame per detik. |
| random | Menentukan posisi dan variasi gerak objek secara acak. |
| sys | Mendukung proses keluar dari game. |

# 6. Struktur File Proyek

- **main.py —** Berisi kode utama game, kelas sprite, aturan permainan, dan pengelolaan layar.

- **File gambar .png —** Digunakan untuk aset pesawat, peluru, dan animasi ledakan.

- **File audio .wav dan .mp3 —** Digunakan untuk efek suara dan musik permainan.

# 7. Cara Menjalankan Game

Pastikan Python telah terpasang. Pygame juga harus tersedia pada lingkungan Python yang digunakan. Jika Pygame belum terpasang, jalankan perintah berikut melalui terminal:

python -m pip install pygame

Setelah instalasi selesai, buka terminal pada folder proyek yang berisi file main.py, kemudian jalankan:

python main.py

Game perlu dijalankan dari folder proyek agar file gambar dan audio yang menggunakan path relatif dapat ditemukan.

# 8. Kesimpulan

Pixel Galaxy War adalah game arcade 2D bertema luar angkasa yang berfokus pada kemampuan pemain menghindari serangan dan menembak musuh untuk memperoleh skor. Game menyediakan kontrol melalui mouse maupun keyboard, sistem nyawa dan skor, beberapa jenis musuh, efek visual, serta audio. Dari sisi pengembangan, Python dan Pygame digunakan untuk mengatur tampilan, input, sprite, aset gambar, audio, dan waktu permainan. Proyek dijalankan melalui file main.py setelah Python dan Pygame tersedia.
