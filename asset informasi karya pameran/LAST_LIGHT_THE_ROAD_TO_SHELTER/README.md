# LAST LIGHT: THE ROAD TO SHELTER

Game survival zombie 3D bergaya low-poly/voxel yang dibuat dengan **Three.js + Vite + TypeScript**, dirancang untuk berjalan sepenuhnya di browser dan dapat di-deploy sebagai situs statis ke **GitHub Pages**.

Kota Arunika telah jatuh oleh wabah **The Greyfall**. Sebagai penyintas yang terpisah dari kelompok evakuasi, kamu harus menyusuri kota, mencari perlengkapan, menghadapi **Hollow**, membantu atau menolak penyintas lain, dan mencapai **Shelter Nusa** di ujung utara.

---

## Fitur

- **Dunia 3D procedural** - distrik kota dengan safe house, minimarket, apotek, bengkel, pos keamanan, apartemen, area parkir, barikade, gang, dan shelter; seluruh model dibangun dari geometri low-poly Three.js.
- **Pemain third-person** - gerak WASD/joystick, sprint, dodge dengan i-frame, serangan ringan/berat, animasi prosedural, kamera orbit dengan collision dinding, dan senter.
- **Survival** - health, hunger, thirst, stamina, fatigue, infection, bleeding, stress - semuanya memiliki efek gameplay dan cara pemulihan.
- **Hollow AI** - state machine `IDLE → WANDER → INVESTIGATE → CHASE → ATTACK → STAGGER → DEAD`, penglihatan berbasis jarak/FOV/line-of-sight, pendengaran, pathfinding A*, dan 4 varian: Wanderer, Runner, Brute, Screamer.
- **Looting & inventory** - container dunia dengan loot deterministik per run, inventory berbasis grid + berat, equipment senjata, hotbar, stack, durability.
- **Storage** - transfer dua arah antara tas dan container, isi container tersimpan setelah save/load, tanpa duplikasi item.
- **Crafting** - resep dengan validasi bahan secara atomik.
- **NPC, dialog bercabang, quest & reputasi** - Mara, Raka, Sari, Dimas, Bima; quest utama dan samping dengan reward yang benar-benar masuk ke inventory/flag dunia.
- **Cerita** - prologue, penamaan karakter dengan validasi, 5 chapter, catatan lore, radio, dan akhir Act I di Shelter Nusa.
- **Save/load** - 3 slot manual + autosave, IndexedDB dengan fallback `localStorage`, schema versioning, validasi save, dan migrasi.
- **Siklus siang/malam & cuaca** - cerah, berawan, hujan, kabut, dengan pencahayaan dan fog yang berubah.
- **UI responsif & kontrol mobile** - virtual joystick, tombol aksi, safe-area inset, overlay rotasi, pengaturan skala UI.
- **Audio prosedural** - seluruh SFX/ambience disintesis dengan Web Audio API (tanpa file audio), dimulai setelah interaksi pengguna.
- **Pengaturan** - volume, kualitas grafis, sensitivitas kamera, invert Y, skala UI, screen shake, reduced motion, FPS meter.
- **Pengujian** - 53 unit test (Vitest) dan rangkaian smoke test end-to-end dengan Playwright/Firefox.

---

## Menjalankan

Prasyarat: Node.js 20+ (dikembangkan dengan Node 24, CI memakai Node 22).

```bash
npm install       # atau npm ci
npm run dev       # dev server Vite (http://localhost:5173)
```

Build produksi:

```bash
npm run build     # typecheck + vite build -> dist/
npm run preview   # pratinjau build produksi
```

Pengujian:

```bash
npm test          # Vitest
npm run typecheck # tsc --noEmit
```

---

## Deploy ke GitHub Pages

1. Push repository ke GitHub (branch `main`).
2. Buka **Settings → Pages → Build and deployment**, pilih **Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` akan build dan deploy pada setiap push ke `main`.
4. Base path Vite otomatis mengikuti nama repository saat berjalan di GitHub Actions (`GITHUB_REPOSITORY`), sehingga aset tidak pecah di subpath `https://<user>.github.io/<repo>/`.

Tidak diperlukan backend, server Node, database, atau API key.

---

## Kontrol

### Desktop

| Aksi | Tombol |
|---|---|
| Gerak | `W A S D` / panah |
| Kamera | Mouse (pointer lock) atau klik-kanan + seret |
| Serang ringan | Klik kiri |
| Serang berat | Klik kanan |
| Sprint | `Shift` |
| Dodge | `Space` |
| Interaksi / loot | `E` |
| Inventaris | `I` / `Tab` |
| Jurnal quest | `J` |
| Crafting | `C` |
| Senter | `F` |
| Hotbar | `1`–`6` |
| Jeda | `Esc` |

### Smartphone (landscape)

Joystick virtual di kiri bawah, drag sisi kanan untuk kamera, tombol serang/interaksi/dodge/sprint/inventaris di kanan. Portrait menampilkan instruksi rotasi; orientation lock dicoba setelah interaksi dan tidak dipaksakan jika browser menolak (mis. iOS Safari).

---

## Data & Privasi

Save game dan pengaturan disimpan **lokal di browser** (IndexedDB, fallback `localStorage`). Tidak ada server, akun, atau sinkronisasi cloud. Menghapus data browser akan menghapus save. Tidak ada API key atau kredensial di frontend.

---

## Struktur

```
src/
  core/      SceneManager, AssetManager, GameLoop, Game (orchestrator)
  world/     Environment, MapManager, DayNightCycle, Batching, layout
  entities/  Player, NPC, Zombie, Humanoid, Weapons, PlayerCamera
  systems/   Inventory, Storage, Crafting, Quest, Dialogue, Survival, Loot, Save, Settings, Audio
  ai/        Navigation (grid A*)
  input/     InputManager (keyboard, mouse, pointer lock, touch)
  ui/        UIManager, CharacterPreview, styles/
  data/      items, recipes, quests, dialogues, npcs, zombies, loot
tests/       unit/integration tests Vitest
```

---

## Dokumentasi lain

- [`PROJECT_PLAN.md`](PROJECT_PLAN.md) - audit, arsitektur, milestone, risiko, keputusan teknis.
- [`ASSET_CREDITS.md`](ASSET_CREDITS.md) - sumber & lisensi aset dan dependency.
- [`QA_REPORT.md`](QA_REPORT.md) - hasil pengujian nyata dan checklist QA.

---

## Known Limitations

Lihat bagian lengkap di [QA_REPORT.md](QA_REPORT.md). Ringkasnya:

- Seluruh senjata bersifat melee; sistem ranged/ammo belum diimplementasikan.
- Aset 3D/audio sepenuhnya prosedural - tidak ada model GLB atau klip animasi hasil DCC.
- Inventaris memakai klik/pilih (bukan drag-and-drop) dan belum memiliki split-stack manual.
- NPC tidak memiliki jadwal harian; mereka tetap di lokasi masing-masing.
- Pengujian perangkat mobile nyata terbatas pada emulasi viewport; pointer/touch dan orientation lock sangat bergantung browser.
- Save lokal terikat perangkat/browser dan tidak disinkronkan.
- Performa terukur di Firefox headless dengan software rendering (~800 draw calls, ~34 ribu triangle); belum divalidasi pada GPU mobile nyata.
