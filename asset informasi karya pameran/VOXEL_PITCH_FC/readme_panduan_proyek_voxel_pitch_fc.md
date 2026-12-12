# ⚽ VOXEL PITCH FC (7v7 Pro Edition)

**VOXEL PITCH FC** adalah game sepak bola 3D berbasis web yang dibangun menggunakan **Three.js**, **HTML5**, **CSS3**, dan **JavaScript ES Modules**. Game ini memadukan gaya visual karakter *stylized voxel/blocky* dengan kamera pertandingan *horizontal broadcast* ala PES/eFootball dan EA Sports FC, serta sistem manajemen skuad, koleksi pemain 3D, misi, dan *Scout Crate* (gacha).

Seluruh aplikasi berjalan 100% di sisi klien (*client-side*) tanpa memerlukan server backend, database eksternal, maupun proses build rumit, sehingga siap langsung dipublikasikan ke **GitHub Pages** atau hosting statis lainnya.

---

## ✨ Fitur Utama

1. **Pertandingan Sepak Bola 3D Horizontal (7v7)**
   - Lapangan berukuran standar proporsional ($96\text{ m} \times 60\text{ m}$) dengan orientasi horizontal (Tim Home bertahan di kiri $x = -48\text{ m}$ dan menyerang ke kanan $x = +48\text{ m}$).
   - Stadion 3D lengkap dengan rumput bergaris vertikal, garis lapangan standar FIFA, gawang berjaring yang bergetar (*deformable net*) saat gol, papan iklan LED, *dugout* pemain cadangan, 4 menara lampu stadion, serta lebih dari 1.200 penonton voxel berbasis `InstancedMesh`.
   - 4 pilihan sudut kamera: **Broadcast** (TV Horizontal), **Tele** (Taktis Lebar), **Dynamic** (Aksi Dekat), dan **Pro** (Sudut Pandang Belakang Pemain).

2. **Fisika Bola Realistis & Aturan Pertandingan Lengkap**
   - **Efek Magnus (*Curve & Topspin*)**: Mengarahkan stik/tombol saat menendang memberikan efek lengkung (*curl*) maupun *topspin dip* pada bola.
   - **Kolisi Tiang & Mistar Silindris**: Bola yang membentur tiang atau mistar memantul secara akurat disertai efek suara dentingan logam, percikan partikel, *camera shake*, dan *slow-motion* dramatis.
   - **Set-Piece & Wasit**: Mendukung *Kickoff*, *Halftime*, *Fulltime*, *Throw-In* (lemparan ke dalam), *Goal Kick* (tendangan gawang), *Corner Kick* (tendangan sudut), dan *Free Kick* (tendangan bebas akibat tekel keras dari belakang).

3. **AI Taktis 7v7 & Mode Latihan**
   - **Quick Match**: Melawan 3 klub AI (*Crimson Rovers*, *Cobalt United*, *Solaris Titans*) dengan 3 tingkat kesulitan (*Rookie*, *Pro*, *World Class*) dan durasi babak yang dapat diatur.
   - **Training Arena**: Mode latihan bebas untuk melatih akurasi tembakan melengkung, umpan terobosan, dan kontrol bola dengan tombol reset bola instan.

4. **Meta-Game: Squad, Koleksi 3D, Crates & Storage**
   - **Squad & Tactics**: Atur formasi 7v7 (`2-2-2 Classic`, `2-3-1 Control`, `3-2-1 Counter`), tukar posisi pemain inti dan cadangan, atau gunakan fitur **Auto-Build Best**.
   - **Player Collection & 3D Inspector**: 16 karakter unik dengan 10 arketipe visual (*Ninja, Striker, Cyber-Bot, Pirate, Professor, Crash-Dummy, Orc, Agent, Viking, Geisha*), lengkap dengan modal inspeksi model 3D yang dapat diputar $360^\circ$ dan sistem *Level Up* hingga Level 10.
   - **Scout Crates (Gacha)**: 3 pilihan paket rekrutmen dengan transparansi persentase *drop rate*, penarikan $\times 1$ atau $\times 10$, serta konversi otomatis pemain duplikat menjadi *Player Shards*.
   - **Save System Lokal**: Penyimpanan progres otomatis melalui `localStorage` dengan validasi versi skema dan fitur *Reset Save Data* berkonfirmasi ganda.

---

## 🎮 Panduan Kontrol

### Desktop (Keyboard)
| Tombol | Fungsi |
| :--- | :--- |
| `W A S D` / `Arrow Keys` | Menggerakkan pemain & mengatur arah lengkungan (*curl*) |
| `Shift` | *Sprint* (lari cepat, mengonsumsi stamina) |
| `J` (Tahan & Lepas) | Umpan mendatar terarah (*Charged Ground Pass*) |
| `L` (Tahan & Lepas) | Umpan terobosan ke ruang kosong (*Lead Through Ball*) |
| `K` (Tahan & Lepas) | Tendangan ke gawang (*Power / Curve Shot*) |
| `Space` | Ganti pemain terdekat (*Switch*) & Tekel (*Slide Tackle*) |
| `Esc` | Jeda pertandingan (*Pause Menu*) |

### Smartphone / Tablet (Mode Landscape)
> **Catatan:** Pada layar ponsel dalam posisi *portrait* (tegak), game akan menampilkan instruksi otomatis untuk memutar layar ke posisi **landscape** (mendatar) demi kenyamanan kamera dan kontrol sentuh.

- **Virtual Joystick (Kiri Bawah)**: Kontrol pergerakan $360^\circ$ dan arah tendangan.
- **SHOOT (Merah)**: Tahan untuk mengisi daya tendangan, lepas untuk menembak.
- **PASS (Hijau)**: Umpan otomatis ke rekan satu tim terbaik sesuai arah bidikan.
- **THRU (Biru)**: Umpan terobosan mendahului pergerakan penyerang.
- **SPRINT (Kuning)**: Lari cepat.
- **SWCH (Abu-abu)**: Berpindah ke bek terdekat dan melakukan tekel.

---

## 🚀 Cara Menjalankan Secara Lokal

Karena game ini menggunakan `<script type="module">` dan `importmap` untuk memuat Three.js, file `index.html` harus dijalankan melalui server HTTP lokal (bukan dibuka langsung via protokol `file://`).

1. **Menggunakan Node.js (`npx serve`)**:
   ```bash
   npx serve .
   ```
   Buka alamat yang muncul di terminal (biasanya `http://localhost:3000`).

2. **Menggunakan Python 3**:
   ```bash
   python -m http.server 8080
   ```
   Buka `http://localhost:8080` di browser.

3. **Menggunakan VS Code Live Server**:
   - Klik kanan pada file `index.html` lalu pilih **Open with Live Server**.

---

## 🌐 Deployment ke GitHub Pages

Proyek ini dirancang khusus agar kompatibel dengan **GitHub Pages** tanpa konfigurasi path absolut:

1. Buat repository baru di GitHub (misalnya `voxel-pitch-fc`).
2. Unggah `index.html`, `README.md`, dan `GAME_DESIGN.md` ke branch `main`.
3. Buka menu **Settings** $\rightarrow$ **Pages** di repository GitHub Anda.
4. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu beberapa saat hingga URL GitHub Pages aktif dan game siap dimainkan langsung dari browser desktop maupun smartphone.

---

## 📄 Lisensi & Atribusi Aset

- **Engine 3D**: [Three.js](https://threejs.org/) (`v0.160.0`) — Lisensi MIT.
- **Tipografi**: Google Fonts (*Orbitron* & *Inter*) — Lisensi SIL Open Font License (OFL).
- **Gaya Visual Karakter**: Terinspirasi dari gaya *blocky/voxel* [Kenney](https://kenney.nl/) (CC0 1.0 Universal), diimplementasikan secara prosedural menggunakan HTML5 Canvas `NearestFilter` pixel-art dan geometri Three.js orisinal.
- **Efek Suara**: Disintesis secara *real-time* menggunakan **Web Audio API** bawaan browser tanpa file audio eksternal berhak cipta.