# WIRATAMA: Jawara Nusantara — 3D Martial Arts Action Game

**Dikembangkan oleh:** Tim SiHitamGames Studio  

**WIRATAMA: Jawara Nusantara** adalah game aksi bela diri *side-view* 3D sinematik berbasis web yang dikembangkan oleh **Tim SiHitamGames Studio**. Game ini terinspirasi oleh kekayaan ragam tradisi pencak silat, seni tempa pusaka, dan nilai persaudaraan Nusantara. Dirancang tanpa ketergantungan *backend* atau server eksternal, game ini berjalan mulus di browser desktop maupun *smartphone*, serta mendukung penuh kontrol **Keyboard**, **Multi-Touch**, dan **Gamepad API**.

## Daftar Isi

 1. [Visi & Premis Cerita](#1-visi--premis-cerita)

 2. [Fitur Utama](#2-fitur-utama)

 3. [Panduan Kontrol Multi-Perangkat](#3-panduan-kontrol-multi-perangkat)

 4. [Struktur Campaign & Codex Budaya](#4-struktur-campaign--codex-budaya)

 5. [Arsitektur Teknis & Sistem Combat](#5-arsitektur-teknis--sistem-combat)

 6. [Aturan Penyimpanan & Hard Reset](#6-aturan-penyimpanan--hard-reset)

 7. [Cara Menjalankan Lokal & Deploy ke GitHub Pages](#7-cara-menjalankan-lokal--deploy-ke-github-pages)

 8. [Histori Log Pengembangan (Changelog & Engineering Audit)](#8-histori-log-pengembangan-changelog--engineering-audit)

 9. [Laporan Quality Assurance (QA Test Matrix)](#9-laporan-quality-assurance-qa-test-matrix)

10. [Developer, Lisensi & Catatan Budaya](#10-developer-lisensi--catatan-budaya)

## 1. Visi & Premis Cerita

Di kepulauan fiktif yang terinspirasi oleh Nusantara, keseimbangan ilmu bela diri dijaga oleh para pendekar dari berbagai perguruan. Sebuah kekuatan bernama **Kabut Kelam** mulai menebar fitnah antar perguruan, mencuri fragmen naskah jurus, dan berambisi menyeragamkan seluruh aliran bela diri di bawah satu kendali tunggal.

Pemain berperan sebagai pendekar muda yang memulai perjalanan tanpa gelar dari halaman padepokan tua hingga Puncak Mandala—membuktikan bahwa persatuan sejati lahir dari saling menghormati keberagaman tradisi, bukan menyeragamkannya.

## 2. Fitur Utama

* **Grafis 3D Real-Time (Three.js r160):**

  * Model karakter 3D hierarkis berartikulasi (*pelvis*, *torso*, *head*, *shoulders*, *elbows*, *hands*, *hips*, *knees*, *feet*) dengan busana adat *Iket Kepala*, kain *Sampur* dinamis, dan tekstur batik/lurik/kawung prosedural.

  * Senjata 3D terpasang langsung di genggaman karakter: **Keris Pusaka ber-luk**, **Karambit Kembar**, dan **Gada Besi** milik Mini-Boss Jagabaya.

  * 9 lingkungan arena 3D berlapis (*Desa Wringin*, *Padepokan Banyuasin*, *Rimba Tropis*, *Kaki Gunung*, *Balai Pusaka*, *Pasar Pelabuhan*, *Benteng Karang Pesisir*, *Kompleks Arsip Kuno*, dan *Puncak Mandala*) lengkap dengan pencahayaan 3-titik, bayangan lembut (*PCFSoftShadowMap*), kabut eksponensial, dan partikel atmosferik.

* **Sistem Pertarungan Taktis & Responsif:**

  * Pemisahan ketat antara *Startup*, *Active*, dan *Recovery frames*.

  * Pemisahan *Hitbox* serangan dan *Hurtbox* tubuh (termasuk penyesuaian *hurtbox* saat *crouch* dan *knockdown*).

  * **Tangkisan Sempurna (Parry):** Menekan tombol tangkis tepat sebelum serangan mendarat (`0.16s` *parry window*) memantulkan serangan lawan, memulihkan tenaga, dan membuka *counter window*.

  * **Anti-Infinite Combo Scaling:** Setiap rangkaian hit menurunkan persentase *damage* lanjutan secara bertahap dan memicu *knockdown* pada pukulan beruntun keempat.

  * **Mode Debug 3D (`F2`):** Menampilkan *wireframe* *hurtbox* (hijau) dan *hitbox* aktif (merah) langsung di ruang 3D.

* **Dialog Sinematik Dinamis:**

  * Dilengkapi bilah *letterbox*, pergerakan kamera 3D (*dolly/focus*) yang menyorot pembicara aktif, potret karakter SVG beresolusi tinggi, efek ketikan teks (*typewriter*), dan *input debounce* agar tombol dialog tidak bocor ke simulasi duel.

* **Audio Gamelan Prosedural (Web Audio API):**

  * Sintesis musik latar pentatonis bernuansa *Slendro/Pelog* (mode Menu, Stage, dan Boss) serta efek suara benturan bilah, tangkisan, elakan, dan gong tanpa membutuhkan file MP3 eksternal.

## 3. Panduan Kontrol Multi-Perangkat

Game mendeteksi perangkat secara otomatis (**Auto Detect**) atau dapat dikunci secara manual melalui menu **Kontrol**:

| Aksi Pertarungan | Keyboard (Desktop/Laptop) | Smartphone (Multi-Touch) | Gamepad (XInput / DualShock) | 
| ----- | ----- | ----- | ----- | 
| **Maju / Mundur** | `A` / `D` atau `◀` / `▶` | Tombol Arah Kiri / Kanan | Left Analog Stick / D-Pad | 
| **Lompat** | `W` atau `▲` | Tombol `▲` | D-Pad Up / Tombol `A` (Cross) | 
| **Sikap Rendah (Crouch)** | `S` atau `▼` | Tombol `▼` | D-Pad Down / Stick Bawah | 
| **Serangan Cepat (Quick)** | `J` atau `Z` | Tombol `CEPAT` | Tombol `X` (Square) | 
| **Serangan Kuat (Heavy)** | `K` atau `X` | Tombol `KUAT` | Tombol `Y` (Triangle) | 
| **Tangkis / Parry** | `L` atau `C` | Tombol `TANGKIS` | `RB` / `R1` / `RT` | 
| **Elak Cepat (I-Frames)** | `Shift` atau `Space` | Tombol `ELAK` | Tombol `B` (Circle) | 
| **Jeda (Pause)** | `Esc` atau `P` | Tombol `❚❚ JEDA` di HUD | Tombol `Start` / `Options` | 
| **Toggle Debug Hitbox 3D** | `F2` | Menu Pengaturan | Menu Pengaturan | 

## 4. Struktur Campaign & Codex Budaya

Campaign terdiri dari **Prolog + 8 Stage + Epilog**:

1. **Prolog — Nama yang Belum Terukir** (*Desa Wringin*): Pengenalan dasar gerak, tangkisan, dan etos hubungan guru–murid.

2. **Stage 1 — Jejak di Tanah Latihan** (*Padepokan Banyuasin*): Meredam kesalahpahaman antar pendekar; membuka catatan keragaman aliran pencak silat.

3. **Stage 2 — Napas Rimba** (*Hutan Tropis Bukit Kabut Hijau*): Melatih kesadaran ruang, jarak, dan ketenangan kuda-kuda.

4. **Stage 3 — Padepokan yang Terpecah** (*Kaki Gunung*): Menghadapi murid yang terpengaruh fitnah Kabut Kelam.

5. **Stage 4 — Pilihan Pusaka** (*Balai Pusaka Mandala*): Pemain memilih **satu** pusaka untuk seluruh perjalanan:

   * **Keris Pusaka:** Jangkauan jauh dan daya hantam tinggi, namun tempo ayunan lebih terukur.

   * **Karambit Kembar:** Serangan sangat cepat dan kombo beruntun jarak rapat, namun jangkauan lebih pendek.

6. **Stage 5 — Pasar di Bawah Kabut** (*Pasar Pelabuhan Sunda Lama*): Melawan petarung bayaran di bandar niaga lintas pulau.

7. **Stage 6 — Penjaga Gerbang \[MINI-BOSS: Jagabaya\]** (*Benteng Karang Pesisir*): Pertarungan **2 Fase** melawan pengguna gada besi dengan telegraph serangan area.

8. **Stage 7 — Naskah yang Hilang** (*Kompleks Batu & Ruang Arsip*): Menghadapi pengawal elite Kabut Kelam sebelum puncak.

9. **Stage 8 — Bayang Terakhir \[FINAL BOSS: Kala Wisesa\]** (*Puncak Mandala*): Pertarungan **3 Fase** dengan transisi fase sinematik dan gelombang energi Kabut Kelam, dilanjutkan dengan **Epilog** yang menampilkan statistik run pemain.

## 5. Arsitektur Teknis & Sistem Combat

Seluruh kode diorganisasikan ke dalam modul-modul fungsional yang terpisah secara logis di dalam arsitektur *single-file* yang siap di-host sebagai static site:

* `CONFIG`: Pusat parameter fisika arena (`LEFT_WALL`, `RIGHT_WALL`, `GRAVITY`), konstanta petarung (`WALK_SPEED`, `PARRY_WINDOW`, `EVADE_INVULN`), dan *frame data* jurus (`startup`, `active`, `recovery`, `damage`, `staminaCost`, `guardDamage`, `knockback`).

* `SaveSystem`: Mengelola penyimpanan lokal dengan validasi versi skema (`SAVE_VERSION = 1`) dan *in-memory fallback* jika browser memblokir `localStorage`.

* `AudioEngine`: Synthesizer Web Audio API berbasis tangga nada pentatonis Nusantara.

* `InputManager`: Lapisan abstraksi input terpadu yang menggabungkan `keydown/keyup`, `PointerEvents` dengan `setPointerCapture` untuk multi-touch mobile, dan *polling* `navigator.getGamepads()` dengan *analog deadzone*.

* `TextureFactory`: Generator tekstur kanvas prosedural untuk motif batik Parang, Kawung, Lurik, papan kayu padepokan, dan lantai batu candi.

* `Fighter3D`: *Finite State Machine* (15 state) dan pembaruan interpolasi kerangka 3D (*skeletal blending*).

* `StageEnvironment3D`: Pembangun latar 3D tematik dan manajemen pembersihan memori geometri/material (*WebGL resource disposal*) setiap pergantian stage.

* `AIController`: Kecerdasan buatan berbasis jarak, peluang aksi, jeda reaksi manusiawi, dan transisi fase boss.

* `CombatEngine3D`: Penyelesaian tabrakan *pushbox*, deteksi *AABB hitbox/hurtbox*, *hit-stop*, *screen shake*, percikan 3D, tebasan cahaya (*slash arc*), dan proyektil boss.

* `Wiratama3DGame`: Orkestrator utama *game loop* (`requestAnimationFrame` dengan pembatasan `dt <= 0.05s`), kamera sinematik 3D, dan pengikat antarmuka UI/UX.

## 6. Aturan Penyimpanan & Hard Reset

Data disimpan pada tiga kunci `localStorage` yang terisolasi:

* `wiratama_settings_v1`: Volume audio, intensitas *screen shake*, *reduced motion*, tampilan angka HP, mode perangkat input, dan status debug hitbox.

* `wiratama_profile_v1`: Nama pendekar yang diukir pemain.

* `wiratama_run_v1`: Status perjalanan aktif, indeks stage, pusaka pilihan, *codex* terbuka, dan rekor kombo.

**Mekanisme Atomic Defeat Hard Reset:**
Apabila pemain kalah dalam duel mana pun (atau memilih menyerah dari menu Jeda), fungsi `hardResetRunOnDefeat()` segera mengunci input pertarungan dan menimpa kunci `wiratama_run_v1` kembali ke kondisi awal (Prolog, tanpa pusaka). Pengaturan aksesibilitas (`wiratama_settings_v1`) dan nama pendekar (`wiratama_profile_v1`) tetap dipertahankan secara utuh bahkan setelah halaman di-*reload*.

## 7. Cara Menjalankan Lokal & Deploy ke GitHub Pages

### Menjalankan Secara Lokal

Karena proyek menggunakan ES5/ES6 standar dan memuat Three.js melalui CDN dengan fallback otomatis tanpa memerlukan tahap *build* (Webpack/Vite), Anda dapat langsung menjalankan server statis lokal:

```
# Opsi 1: Menggunakan Python 3
python -m http.server 8080

# Opsi 2: Menggunakan Node.js (npx serve)
npx serve .

```

Kemudian buka `http://localhost:8080` di browser Anda.

### Deploy ke GitHub Pages

1. Unggah `index.html` dan `README.md` ke repositori GitHub Anda (pada branch `main`).

2. Buka tab **Settings** → **Pages** pada repositori tersebut.

3. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**.

4. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.

5. Tunggu beberapa saat hingga GitHub Pages menerbitkan URL `https://<username>.github.io/<nama-repo>/`. Seluruh jalur aset telah dikonfigurasi agar kompatibel dengan *repository subpath*.

## 8. Histori Log Pengembangan (Changelog & Engineering Audit)

Berikut adalah catatan kronologis seluruh iterasi rekayasa, peningkatan visual, dan perbaikan bug yang dikerjakan oleh **Tim SiHitamGames Studio** selama pengembangan proyek:

### `[v1.0.0]` — Fondasi Arsitektur & Vertical Slice Combat 2D

* **Implementasi Awal:** Merancang struktur modular berdasarkan spesifikasi `MASTER_GAME_INSTRUCTIONS.md` dan `AI_GAME_DEVELOPMENT_SKILL.md`.

* **Sistem Inti:** Membangun *game loop* `requestAnimationFrame` dengan pembatasan `deltaTime` maksimal `0.05s` agar karakter tidak mengalami *teleport* ketika tab browser berpindah fokus.

* **Mekanik Pertarungan:** Mengimplementasikan *state machine* karakter, pemisahan *hitbox* dan *hurtbox*, sistem stamina, *input buffer* (`140ms`), serta *combo scaling*.

* **Campaign & Penyimpanan:** Menyusun alur Prolog + 8 Stage + Epilog, pilihan senjata Keris vs Karambit di Stage 4, serta sistem *Atomic Hard Reset* saat kalah.

### `[v2.0.0]` — Peningkatan Visual Karakter, Latar Parallax & UI/UX Triple-A

* **Perombakan Antarmuka (UI/UX):** Mengganti panel standar menjadi antarmuka *glassmorphism* beraksen emas Nusantara (`Cinzel` & `Plus Jakarta Sans`), ornamen sudut tradisional, *dual-layer health bar* dengan indikator lag damage, dan *segmented stamina bar*.

* **Perbaikan Asset & Dialog Sinematik:** Menambahkan potret karakter khusus pada HUD dan kotak dialog, serta menyempurnakan animasi efek tebasan, percikan api, dan latar berlapis.

### `[v2.1.0]` — Audit Stabilitas & Perbaikan Bug Kritis

* **\[BUGFIX\] Kebocoran Input Dialog ke Pertarungan:** Menambahkan pelindung `lastDialogAdvanceAt` (`180ms` *debounce*) dan pembersihan status tombol (`input.clearAll()`) saat dialog selesai agar menekan tombol `Space` atau `J` untuk menutup dialog tidak langsung memicu serangan/elakan pada frame pertama pertarungan.

* **\[BUGFIX\] Stamina & Guard Lock:** Memperbaiki kondisi ketika stamina pemain habis saat menahan *guard* sehingga otomatis memicu status *Guard Break* (`HITSTUN`) dan mencegah karakter terkunci dalam pose bertahan selamanya.

* **\[BUGFIX\] Multi-Touch Pointer Capture:** Menambahkan penanganan `pointercancel` dan `lostpointercapture` pada tombol sentuh virtual agar tombol tidak tersangkut dalam keadaan tertekan saat jari pengguna bergeser keluar area tombol di layar ponsel.

* **\[BUGFIX\] Hard Reset Saat Quit dari Pause Menu:** Memastikan tombol *Kembali ke Menu Utama* di menu Jeda menampilkan dialog konfirmasi dan menjalankan `hardResetRunOnDefeat()` secara atomik sebelum kembali ke layar utama.

### `[v3.0.0]` — Migrasi Penuh ke 3D WebGL Engine (Three.js r160)

* **Transformasi 3D Real-Time:** Menggantikan *renderer* Canvas 2D dengan pipeline 3D **Three.js** penuh beserta CDN fallback otomatis (`jsDelivr` → `unpkg`).

* **Model Karakter 3D Hierarkis (`Fighter3D`):** Membangun kerangka 3D berartikulasi lengkap dengan kepala ber-Iket Kepala / Mahkota Raja, kain *Sampur* beranimasi dinamis, zirah bahu Mini-Boss Jagabaya, jubah & aura Kabut Kelam Final Boss Kala Wisesa, serta siluet senjata 3D nyata di tangan (Keris ber-luk, Karambit kembar, dan Gada besi).

* **Texture Factory Prosedural (`TextureFactory`):** Menghasilkan tekstur kanvas motif batik *Parang*, *Kawung*, *Lurik*, papan kayu padepokan, dan ubin batu candi secara prosedural tanpa ketergantungan gambar eksternal yang rawan gagal muat.

* **Kamera Sinematik 3D Dinamis:** Mengimplementasikan interpolasi kamera (`lerp`) yang menyesuaikan jarak *zoom* berdasarkan jarak kedua petarung saat duel, serta melakukan *camera dolly/focus* langsung ke arah pembicara aktif selama adegan dialog sinematik dengan bilah *letterbox*.

* **Manajemen Memori WebGL:** Menambahkan metode `dispose()` pada seluruh geometri, material, dan tekstur setiap kali arena berganti untuk mencegah kebocoran memori GPU (*memory leak*).

## 9. Laporan Quality Assurance (QA Test Matrix)

| Kategori | Skenario Pengujian | Status | Hasil Aktual & Verifikasi | 
| ----- | ----- | ----- | ----- | 
| **3D Rendering** | Inisialisasi WebGL, bayangan, dan pergantian 9 arena | **LULUS** | Seluruh 9 tema lingkungan 3D dirender stabil pada 60 FPS dengan pembersihan geometri/material bersih. | 
| **Input Keyboard** | Tahan arah gerak, kombinasi serangan cepat + kuat, pause (`Esc`) | **LULUS** | Gerak responsif tanpa tersangkut; *input cancel* dari serangan cepat ke kuat berjalan sesuai *frame window*. | 
| **Combat & Hitbox** | Serangan di luar jangkauan, *Parry* awal, *Guard Break*, dan *Combo* | **LULUS** | Tidak terjadi *phantom hit*; *parry* memicu *hit-stop* dan memantulkan lawan; *combo* ke-4 memicu *knockdown*. | 
| **Boss Multi-Fase** | Transisi Fase 2 Jagabaya (50% HP) & Fase 2/3 Kala Wisesa (66%/33% HP) | **LULUS** | Banner fase muncul akurat, musik dan agresivitas AI meningkat, proyektil gelombang memiliki *telegraph* jelas. | 
| **Mobile Touch** | Tekan arah + tombol serangan secara bersamaan (Multi-Touch) | **LULUS** | `PointerEvents` dengan `pointerId` terpisah memungkinkan bergerak sambil menyerang/menangkis tanpa konflik. | 
| **Gamepad API** | Koneksi controller, *analog deadzone*, dan pemutusan mendadak | **LULUS** | Controller terdeteksi otomatis; *deadzone* `0.26` mencegah *drift*; status kembali ke keyboard saat dicabut. | 
| **Save & Hard Reset** | Kalah dalam duel → muat ulang (*reload*) halaman browser | **LULUS** | Kunci `wiratama_run_v1` tereset ke Prolog setelah reload, sementara nama pendekar dan pengaturan tetap utuh. | 
| **Dialog Sinematik** | Pergerakan kamera 3D antar pembicara & skip adegan | **LULUS** | Kamera berpindah halus menyorot pembicara aktif; input dialog tidak bocor ke gerakan karakter saat duel dimulai. | 

## 10. Developer, Lisensi & Catatan Budaya

* **Developer:** **Tim SiHitamGames Studio** — Bertanggung jawab penuh atas desain permainan, arsitektur engine 3D, pemodelan prosedural, penulisan naskah cerita, dan penjaminan mutu (*Quality Assurance*).

* **Orisinalitas Karya:** Seluruh tokoh, nama perguruan, alur cerita, dan desain visual dalam **WIRATAMA: Jawara Nusantara** merupakan karya fiksi orisinal yang dikembangkan oleh Tim SiHitamGames Studio untuk mengapresiasi keragaman budaya bela diri Indonesia.

* **Etika Representasi Budaya:** Catatan budaya dalam fitur **Codex Budaya** memisahkan secara jelas antara fakta tradisi Nusantara (seperti keragaman aliran pencak silat di berbagai daerah, konteks sejarah Keris dan Karambit yang berbeda asal-usulnya) dengan unsur fiksi dalam cerita game.

* **Pustaka Pihak Ketiga:** Menggunakan [Three.js](https://threejs.org/) (MIT License) dan [Tailwind CSS](https://tailwindcss.com/) (MIT License) melalui CDN publik.