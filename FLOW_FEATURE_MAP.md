# FLOW_FEATURE_MAP.md

Akun: `andri.whatsapp.001@gmail.com` · Tier **PRO** · UI Bahasa Indonesia
Recon: 2026-12-02 15:12–15:21 WIB (read-only, tanpa generate)

Status: **VERIFIED** = sudah dites generate · **AVAILABLE** = terlihat di UI, belum dites · **UNAVAILABLE** = tidak ada · **UNCERTAIN** = belum bisa dipastikan

> Status update (2026-12-03 00:02 WIB): `Mode: Gambar` (`Nano Banana Pro` & `Nano Banana 2.1`, 0 kredit), multi-referensi gambar (`>= 5` lampiran sekaligus di Gambar Mode = 0 kredit), `Koleksi` (drag-and-drop), picker `Karakter` (`/character` read-only), dan **`Mode: Video` -> `Frame` (`Omni 1.2 Flash 360p 8 dtk`, 8 kredit)** sudah **VERIFIED**. `Perpanjang video` (Extend), `Pisahkan klip`, dan `Simpan frame` terverifikasi **AVAILABLE** di dalam Video/Scene Timeline Editor (`/edit/<id>`).

## Kredit

| Item | Nilai yang tampil |
|---|---|
| Saldo | **1.042 kredit Google Flow** (per 2026-12-03 00:02 WIB, pasca-EXP-004) |
| Info reset | "Direset pada 9 Des pukul 12.39" |
| Catatan Aimem | 3.000 kredit, 2.000 hangus 9 Des. **Tidak cocok** dengan saldo akun ini. Lihat FLOW_LIMITATIONS.md |

## Biaya per mode (sesuai yang ditampilkan UI)

### Gambar (`Mode: Gambar`)
| Model | Biaya |
|---|---|
| Nano Banana Pro | 0 kredit (x2) |
| Nano Banana 2 Lite | 0 kredit (x2) |
| Nano Banana 2.1 | 0 kredit (x2), punya `Tingkat penalaran` Rendah/Sedang/Tinggi |

Rasio: 16:9, 4:3, 1:1, 3:4, 9:16 · Output: x1–x4

### Video (`Mode: Video`, jenis `Frame` atau `Bahan`)
| Model | Setting | Biaya x1 | Catatan |
|---|---|---|---|
| Omni 1.2 Flash | 360p, 8 dtk | 8 | model terbaru |
| Omni 1.2 Flash | 720p, 3 dtk | 9 | |
| Omni 1.2 Flash | 720p, 8 dtk | 24 | x2 = 48 |
| Omni 1.2 Flash | 720p, 15 dtk | 60 | |
| Omni 1.1 Flash | 720p, 8 dtk | 12 | **dihentikan 5 Des** · durasi 4/6/8/10 dtk |
| Veo 3.1 - Lite | — | 10 | tanpa pilihan durasi/resolusi |
| Veo 3.1 - Fast | — | 20 | **dihentikan 5 Des** |
| Veo 3.1 - Quality | — | 100 | **dihentikan 5 Des** |

Rasio video: 16:9, 9:16 saja · Resolusi (Omni): 360p, 720p · Output: x1–x4

## Inventaris fitur

| # | Fitur | Status | Bukti / label UI |
|---|---|---|---|
| 1 | Organisasi project | AVAILABLE | `+ Project baru`, urut: Terakhir diubah / Tanggal dibuat / Judul |
| 2 | Generate gambar | **VERIFIED** | `Mode: Gambar` (`Nano Banana Pro` & `Nano Banana 2.1`, 9:16 = **768×1376 px**, x2, ~8–35 dtk/run, terbukti 0 kredit) |
| 3 | Generate video | **VERIFIED** (`Frame`) | `Mode: Video` → `Frame` (`Awal`): `Omni 1.2 Flash 360p 8 dtk` terverifikasi **8 kredit**, output MP4 muxed (`EXP-004`) |
| 4 | Model & mode | AVAILABLE | lihat tabel di atas |
| 5 | Karakter | AVAILABLE (UI picker **VERIFIED**) | sidebar `Karakter`, `/character`: 6 template, deskripsi teks, `Upload`, `Tambahkan dari project` (membuka modal pemilih aset per project dengan tab `Gambar`/`File yang diupload`, `Upload media`, pencarian, urut `Terbaru`, preview, dan tombol `Tambahkan media`; generasi di `/character` belum dijalankan) |
| 6 | Ingredients / bahan | **VERIFIED** (Gambar) · AVAILABLE (Video) | Di `Mode: Gambar`: picker `+` mendukung **minimal 5 referensi sekaligus** (uji 1–5 lampiran semuanya **0 kredit**). Catatan: referensi ruangan penuh ikut membawa furnitur kecuali diblok eksplisit di prompt. Video `Bahan` belum dites |
| 7 | Referensi gambar | **VERIFIED** (Gambar) | `Tambahkan bahan ke kotak perintah` (`+`) + `Upload media` / aset project di `Mode: Gambar` berhasil jaga identitas Kaka & Moe lintas pose dan latar (lihat EXP-002) |
| 8 | Frame awal / akhir | **VERIFIED** (`Awal`) | Video → `Frame`: slot `Awal` terverifikasi di EXP-004; slot `Akhir` & tombol tukar tersedia (belum dites) |
| 9 | Extend / lanjutan video | **AVAILABLE** | Muncul setelah klip video dibuat: buka klip ke `/edit/<id>` (timeline `00–15s`) → klik `+` (`Tambahkan klip`) di ujung klip → opsi **`Perpanjang video`** dan **`Tambahkan klip`**; juga tersedia `Pisahkan klip` & `Simpan frame` |
| 10 | Kontrol kamera / gerak | UNCERTAIN | tidak ada kontrol khusus di popover. Kemungkinan hanya lewat prompt |
| 11 | Rasio & durasi | AVAILABLE | lihat tabel |
| 12 | Audio / suara | UNCERTAIN | tidak ada toggle audio saat generate. Picker Flow Agent punya tab `Suara`. Ada tombol `Bisukan` di player. Apakah video menghasilkan suara belum diketahui |
| 13 | Edit & iterasi | AVAILABLE | Scene Builder `/scene/<id>` + **Edit viewer per gambar**: `Apa yang ingin Anda ubah?` (in-place edit), crop, `Gunakan kembali perintah`, `Animasikan`, `Tambahkan ke perintah` |
| 14 | Organisasi aset | **VERIFIED** | `Semua media`, `Karakter`, `Adegan`, `Koleksi` (tambah aset ke koleksi via **drag-and-drop** kartu ke kartu koleksi), `Alat`, `Sampah` (soft-trash recoverable), `Favorit`, `Ganti nama`, `Tetapkan sampul project` |
| 15 | Export / download | AVAILABLE | `Download project`, `Download adegan`, dan **per aset**: `Download` di menu kartu & `Download media` di viewer edit |
| 16 | Kredit & batas | AVAILABLE | biaya tampil sebelum generate ("Pembuatan akan menggunakan N kredit") |
| — | Flow Agent (chat) | **VERIFIED** (`Setelan agen` & `Memori`) | panel `Agen Flow`, `Setelan agen` (cakupan per project): `Konfirmasi sebelum membuat` (`Selalu` / `Jangan pernah`), `Default gambar` & `Default video` (`9:16`), **`Memori`** (`+ Tambah baru`, judul + deskripsi + **`+ Tambahkan referensi` multi-gambar per kartu** + toggle `Gunakan memori` per kartu — terverifikasi tersimpan permanen) |
| — | Alat kustom | AVAILABLE | `/create-tool`: "pembuatan alat tidak memerlukan poin AI". Preset Filter gambar, Transformasi gaya, Pengatur kecepatan video |
| — | Avatar | AVAILABLE | `Buat avatar` di setelan akun (tidak relevan untuk faceless) |
| — | Watermark terlihat | AVAILABLE | switch `Penambahan watermark yang terlihat` = off |

## Jejak recon
Recon ini membuat 1 project kosong `Des 02 - 15:12` dan 1 scene kosong `Untitled Scene 12-02 08:18:51`. Tidak ada yang dihapus atau di-generate.
