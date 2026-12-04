# NEXT_STEPS.md — Status & Pekerjaan Berikutnya (2026-12-04)

## 1. Ringkasan Kemajuan Terakhir (`world-3d` & Eksperimen 2D)
- **Arsitektur `world-3d` dirapikan (`/ponytail`):** dipisah menjadi [world-3d/index.html](world-3d/index.html), [world-3d/scene-helpers.js](world-3d/scene-helpers.js), dan [world-3d/locations/komplek.js](world-3d/locations/komplek.js) dengan pemilih **Lokasi** (siap ditambah map baru seperti `kantor.js`).
- **Alat Kamera & Blocking:**
  - **Pin Titik (`Pin Fokus` / `Shift+Klik` & `Pin Berdiri 1.55m`)** + simpan pin per lokasi (`localStorage`) + copy JSON.
  - **Jenis Lensa (`16mm`–`85mm`)**, **Kunci Framing (Dolly-Zoom)**, dan **Slider Distorsi Cembung (Barrel)**.
  - **Karakter Blocking Skala:** dummy **Kaka (1.65m)** & **Moe (1.73m)** dengan arah hadap + toggle sembunyi saat export.
  - **Tampilan & Export:** `MeshToonMaterial` 3-band + tekstur `texGouache` + bayangan biru-ungu + `35mm Film Grain`, serta **Export PNG 9:16 (`1536×2752`)**.
- **Penyempurnaan Denah Komplek (`komplek.js`):**
  - Area parkir Masjid & Ruko diperlebar, trotoar depan `2.0 m`, pagar depan pakai **tali kawat** di antara parkir & trotoar jalan raya.
  - Masjid: pagar halaman `0.55 m`, gerbang diperbesar, dinding & pintu kaca transparan, leveling `+0.24 m` + 1 anak tangga, tempat wudhu & WC, karpet shaf + mimbar.
  - Rumah `R1–R8`: jendela samping hook distandarisasi (`R2`, `R3`, `R8`), pagar depan diturunkan (`0.85 m`) + **pagar geser berjeruji (`1.08 m`)** dengan rel lantai, interior Rumah 8 ditata hangat (sofa, meja Kaka, kasur lipat + bantal/guling, rak buku, dapur, plafon datar + lampu), dan prop Taman/Ruko/kendaraan diisi.
- **Status Draft 2D (`ENV-TEASER-V2-*`):** masih berstatus eksperimen/draft (dibuat sebelum perbaikan pagar geser, resolusi `1536×2752`, dan shader gouache).

---

## 2. Pekerjaan Next (Urutan Prioritas)

1. **Kunci Sudut & Export Ulang Plate `1536×2752` dari `world-3d`**
   - Jalankan `node world-3d/server.mjs` (`http://127.0.0.1:4173/`).
   - Atur ulang sudut kamera (terutama Teras R8) pakai **Pin Fokus / Lensa** supaya pagar depan R8, jalan komplek, pagar rumah seberang, dan tembok pembatas terlihat terpisah jelas (tidak sejajar menumpuk).
   - Export **3 sudut per shot** (Utama, Atas/Cutaway, Samping) di resolusi `1536×2752`.

2. **Putuskan Jalur Visual / Animasi Teaser**
   - **Jalur A (Animasi langsung dari HTML `world-3d`):** tambahkan fitur **Keyframe Kamera (Titik A → Titik B) + rekam video 9:16 (`captureStream` + `MediaRecorder`)** di `world-3d/index.html` untuk gerak kamera/objek tanpa Blender (0 kredit).
   - **Jalur B (2D Paint-Over di Google Flow):** upload plate multi-sudut `1536×2752` + `STY-004` yang sudah di-crop bersih ke Flow (`Nano Banana 2.1`), lalu pakai edit in-place (`Apa yang ingin Anda ubah?`) bila masih ada detail melenceng.

3. **Tambah Lokasi Baru (`Kantor`)**
   - Buat `world-3d/locations/kantor.js` saat denah kantor siap dan daftarkan di array `LOCATIONS` pada `world-3d/index.html`.

4. **Produksi Klip Video Teaser (`EXP-004`+) & Finishing**
   - Gabungkan environment final + `CHR-KAKA-01/02` + `CHR-MOE-01` di Flow untuk generate video `9:16`, unduh aset original, lalu lanjut komposisi/VO di DaVinci Resolve.
