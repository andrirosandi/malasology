# FLOW_EXPERIMENT_LOG.md

Saldo awal: **1.050 kredit** (2026-12-02 15:16 WIB)

## EXP-000 — Recon antarmuka
- Tanggal: 2026-12-02
- Tujuan: memetakan fitur, model, dan biaya tanpa generate
- Kredit sebelum/sesudah: 1.050 / 1.050 (dari UI, tanpa generate)
- Hasil: lihat FLOW_FEATURE_MAP.md
- Pelajaran: gambar tampil 0 kredit, video mulai dari 8 kredit (Omni 1.2 Flash 360p). Tiga model video dihentikan 5 Des.
- Berikutnya: EXP-001 (tes gaya visual dengan gambar)

## EXP-001 — Tes Gaya Visual (Warm Sunlit 90s Cel)
- **Tanggal:** 2026-12-02 15:55–16:04 WIB
- **Project Flow:** `EXP-001 Style Test`
- **Tujuan:** Membandingkan 2 varian gaya garis/tekstur + 2 model gambar (`Nano Banana Pro` vs `Nano Banana 2.1`) dengan subjek & framing identik (Kaka 2012 dari belakang di meja kerja rumah).
- **Fitur diuji:** `Mode: Gambar`, rasio `9:16`, output `x2`, menu kartu & viewer edit.
- **Kredit sebelum / sesudah:** **1.050 / 1.050** (0 kredit terpakai untuk 3 run / 6 gambar).
- **Waktu generate:** ~25–35 detik per run (`x2`).

### Perbandingan Output (diinspeksi langsung via screenshot)
1. **Varian A (`Nano Banana Pro` — Clean Thin Ink)** — `assets/01-style/STY-001_Pro_Clean90sCel.png`
   - Style: Hangat, autentik 90s cel, dinding plester polos Indonesia, bayangan biru-ungu lembut.
   - Faceless: Aman (3/4 belakang, tanpa mata/fitur wajah). Pose duduk kaki terlipat di kursi sangat natural/santai.
   - Catatan: Rambut keriting baru sepundak/tengkuk (belum penuh sebahu).
2. **Varian B (`Nano Banana Pro` — Textured Brush Ink)** — `assets/06-experiments/exp-001/variant_b_nanobananapro_textured.png`
   - Style: Lebih mirip ilustrasi buku/cat air pastel daripada cel animation 90-an.
   - Faceless: **Kurang aman** — sudut terlalu ke samping (profil telinga, rahang, pangkal hidung mulai terlihat).
3. **Varian C (`Nano Banana 2.1`, Penalaran Sedang — Clean Thin Ink)** — `assets/01-style/STY-003_2.1_Clean90sCel.png`
   - Style: **TERBAIK.** Paling mendekati film animasi cel 90-an (garis tinta tipis tegas, cahaya pagi hangat lewat gorden tipis, bayangan biru-ungu kaya, grain halus, detail kamar hidup dengan rak buku/kalender/laptop 2012).
   - Faceless: **Paling aman** (sudut belakang 3/4 ketat, wajah tersembunyi total).

### Pelajaran
- `Nano Banana 2.1` + **Clean Thin Ink** unggul untuk kualitas film 90s cel dan kepatuhan faceless.
- Semua 3 run `x2` menghasilkan 1 gambar kolase 3-panel karena kata `"film still, 35mm film look"` di rasio `9:16`. Prompt selanjutnya harus memakai `"single full-bleed vertical 9:16 frame, no split screen, no panels, no film strip"`.
- Per-asset menu kini terverifikasi punya: `Animasikan` (langsung ke video!), `Tambahkan ke perintah` (langsung jadi bahan!), `Download`, `Gunakan kembali perintah`, dan edit in-place `Apa yang ingin Anda ubah?`.
- **Berikutnya:** Konfirmasi pilihan style dengan user (rekomendasi: Varian C — `Nano Banana 2.1` Clean Thin Ink), lalu lanjut **EXP-002 (Character Reference Pack: Kaka & Moe, 0 kredit)**.

## Rencana (belum dijalankan)

| ID | Tes | Mode | Estimasi kredit |
|---|---|---|---|
| EXP-001 | Gaya: 2–3 varian Analog 90s Cel (ubah 1 variabel per varian), 9:16 | Gambar, Nano Banana Pro vs 2.1 | 0 |
| EXP-002 | Karakter Kaka: 180° Safe-Angle Pack (belakang, 3/4 belakang, OTS, siluet, tangan) | Karakter / Gambar | 0 |
| EXP-003 | Lokasi: meja kerja + teras, 3 sudut kamera per lokasi | Gambar | 0 |
| EXP-004 | Gambar → video: 1 frame awal | Video Frame, Omni 1.2 Flash **360p** 8 dtk | 8 |
| EXP-005 | Bandingkan model video, prompt sama | Veo 3.1 Lite vs Omni 1.2 720p | 10 + 24 |
| EXP-006 | Konsistensi via Bahan (karakter + lokasi) | Video Bahan, Omni 1.2 360p | 8–16 |
| EXP-007 | Multi-shot: frame awal/akhir + Scene Builder, cek extend | Frame + Adegan | ~30–50 |

Total estimasi: kurang dari 150 kredit sebelum mulai produksi B-roll.
