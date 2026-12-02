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
- **Berikutnya:** Ganti `STY-001` & `STY-003` dengan style plate murni tanpa manusia (`EXP-001B`), karena inspeksi full-res (`768×1376`) oleh user menemukan hidung pada `STY-001` akibat frasa `"three-quarter rear view"`.

## EXP-001B — Penggantian Style Reference Murni Tanpa Karakter (`STY-004`)
- **Tanggal:** 2026-12-02 16:25–16:30 WIB
- **Project Flow:** `Content Lab — Master Assets`
- **Tujuan:** Mengganti `STY-001` (hidung terlihat) dan `STY-003` (tepi pipi + poster teks AI) dengan **pure environment style plate** tanpa karakter manusia, bebas teks/poster, dan bebas kolase 3-panel.
- **Fitur diuji:** `Mode: Gambar`, `🍌 Nano Banana 2.1` (`Tingkat penalaran: Sedang`), rasio `9:16`, output `x2`, `Sampah`, `Favorit`, drag-and-drop ke koleksi `01 Style References`.
- **Prompt:** `Single continuous full-bleed vertical 9:16 artwork in analog 90s Japanese cel animation aesthetic with subtle 35mm film grain. Empty quiet bedroom study corner in a modest suburban Indonesian house circa 2012, completely uninhabited with no people. A worn wooden study desk holding an older chunky silver-gray 2012 laptop (screen off), a blank open spiral notebook, a pen, and a plain brown ceramic coffee mug, with an empty simple wooden chair tucked slightly askew. Plain weathered cream-white plaster walls with no posters, no wall art, no calendars, and no text anywhere. Warm clean morning sunlight streaming through simple sheer off-white curtains on a wooden-framed window, casting crisp warm light patches and soft cool blue-violet shadows across the desk and pale tiled floor. Clean thin dark-navy hand-drawn ink outlines, hand-painted matte gouache background textures, mature quiet cinematic atmosphere. No people, no characters, no text, no posters, no glossy 3D, no floating dust particles, no split screen, no panels, no film strip, no borders.`
- **Referensi:** Tidak ada (pure text-to-image).
- **Rasio / Durasi:** `9:16` / gambar diam.
- **Kredit sebelum / sesudah:** **1.050 / 1.050** (0 kredit terpakai).
- **Hasil (diinspeksi langsung):**
  - **Output 1 (`STY-004_2.1_PureStyle_90sCel`, DIPILIH)** — `assets/01-style/STY-004_2.1_PureStyle_90sCel.png`:
    - Single continuous frame 9:16 (tidak ada panel/border).
    - 0 orang, 0 wajah, 0 poster/teks AI.
    - Dinding plester krem Indonesia lengkap dengan stopkontak bulat kecil, meja kayu dengan laptop 2012 mati, buku spiral, pena, cangkir keramik, kursi kayu, gorden tipis dengan cahaya matahari pagi hangat + bayangan biru-ungu, garis tinta navy tipis + latar gouache matte 90s cel.
  - **Output 2** — `assets/06-experiments/exp-001b/output_2_full.png`: juga single-frame bebas orang/teks, tapi sedikit lebih ramai (terminal kabel & tong sampah di lantai); dipindahkan ke `Sampah` di Flow.
- **Yang berhasil:** Menghilangkan frasa `"film still"` dan menambahkan `"Single continuous full-bleed vertical 9:16 artwork ... no split screen, no panels, no film strip, no borders"` sukses menghasilkan **2/2 single frame** (tidak ada lagi kolase 3 panel). Style reference tanpa tokoh aman 100% dari kebocoran wajah.
- **Yang gagal:** Tidak ada pada output EXP-001B.
- **Pelajaran:** Style reference harus berupa **environment/still-life murni tanpa karakter**; untuk prompt karakter nanti, `"three-quarter rear view"` wajib dilarang dan diganti `180° dead-center rear view`, `high rear over-the-shoulder`, `backlit silhouette`, atau `hands close-up`.
- **Berikutnya:** EXP-002 (Character Reference Pack: Kaka & Moe dengan sudut faceless ketat, 0 kredit).

## EXP-002 — Master Character Pack (Kaka & Moe) & Uji Konsistensi Multi-Karakter
- **Tanggal:** 2026-12-02 16:36–16:59 WIB
- **Project Flow:** `Content Lab — Master Assets`
- **Tujuan:** Membangun master referensi faceless 180° untuk **Kaka** (rambut keriting sebahu digerai & diikat) dan **Moe** (versi rapi/stylish/gaul pasca-revisi user), menguji kemampuan multi-referensi Flow, dan mengecek UI `/character`.
- **Fitur diuji:** `Mode: Gambar`, `🍌 Nano Banana 2.1` (`Tingkat penalaran: Sedang`), rasio `9:16`, output `x2`, attachment 1–3 referensi via `+` (plus tes batas attachment `>= 5`), `/character` -> `Tambahkan dari project` (read-only), koleksi `02 Characters` & `04 Consistency Tests`.
- **Kredit sebelum / sesudah:** **1.050 / 1.050** (0 kredit terpakai di seluruh 6 run / 12 gambar, termasuk dengan 1–3 referensi terlampir).

### Ringkasan Tiap Run (semua `9:16`, `Nano Banana 2.1`, 0 kredit)

| Sub-Run | Referensi | Prompt Utama (ringkas) | Output Terpilih & File Lokal | Evaluasi Konkret |
|---|---|---|---|---|
| **2A — Kaka Loose** | `STY-004` | Kaka 180° belakang penuh, rambut keriting sebahu digerai, kaos olive, jeans charcoal, sandal jepit | `CHR-KAKA-01_Back_LooseHair` (`assets/02-characters/CHR-KAKA-01_Back_LooseHair.png`) | **LOLOS.** Rambut keriting penuh jatuh menyentuh bahu, 100% faceless (0 hidung/pipi/mata), gaya 90s cel akurat |
| **2B — Kaka Tied** | `CHR-KAKA-01` + `STY-004` | Kaka yang sama, 180° belakang, rambut diikat cepol rendah santai, kaos olive sama | `CHR-KAKA-02_Back_TiedHair` (`assets/02-characters/CHR-KAKA-02_Back_TiedHair.png`) | **LOLOS.** Identitas (baju, celana, postur, sandal) konsisten 100% dengan `CHR-KAKA-01`; Out2 dipilih karena tembok bersih minim meja |
| **2C — Moe v1** | `STY-004` | Moe kemeja lengan pendek & rambut pendek biasa | *Ditolak user / dipindah ke Sampah* (`step_257_shot_3_exp002_2c_out2.png`) | Terlalu polos/kaku & membawa meja `STY-004`; user koreksi Moe harus **rambut rapi stylish/gaul** |
| **2C-v2 — Moe Stylish/Gaul** | `STY-004` | Moe 180° belakang, **undercut fade modern rapi & bervolume di atas**, kemeja oxford slate-blue pas badan lengan digulung, jam tangan, chinos navy, sneakers, tembok kosong tanpa meja/kursi | `CHR-MOE-01_Back_StylishGaul` (`assets/02-characters/CHR-MOE-01_Back_StylishGaul.png`) | **LOLOS.** Kontras gaya sangat jelas vs Kaka; potongan fade + rambut atas rapi stylish terlihat jelas dari belakang; 0 meja nyasar; 100% faceless |
| **2D — Porch v1** | `CHR-KAKA-01` + `CHR-MOE-01 v1` + `STY-004` | Kaka & Moe berdampingan di teras rumah Cileungsi 2012 | *Diganti ke v2* (`step_270_shot_2_exp002_2d_out1.png`) | Komposisi & suasana Cileungsi sangat bagus, tapi masih memakai Moe versi v1 |
| **2D-v2 — Porch v2** | `CHR-KAKA-01` + `CHR-MOE-01_Back_StylishGaul` + `STY-004` | Kaka (kiri, santai/urakan, rambut keriting loose, kaos olive, sandal jepit) & Moe (kanan, tegap/gaul, undercut fade, kemeja lengan digulung, jam tangan, chinos, sneakers) di teras Cileungsi sore hari | `TEST-002_KakaMoe_Porch_v2` (`assets/06-experiments/exp-002/step_309_shot_2_exp002_2dv2_out1.png`) | **LOLOS KUAT.** 3 referensi sekaligus berhasil menjaga kedua karakter tetap terpisah tanpa trait bleeding; 100% faceless 180°; latar rumah Indonesia & motor bebek terasa autentik |

### Penilaian Kualitas (`TEST-002_KakaMoe_Porch_v2` & Master Pack)
- **Identitas karakter:** Tinggi — perbedaan postur, rambut, kemeja/kaos, jam tangan, dan alas kaki Kaka vs Moe terjaga akurat saat digabung dalam 1 adegan.
- **Kepatuhan faceless:** 100% patuh di semua aset terpilih (`CHR-KAKA-01`, `CHR-KAKA-02`, `CHR-MOE-01`, `TEST-002 v2`) — 0 mata, 0 hidung, 0 profil pipi.
- **Bebas slop:** 0 kolase 3-panel, 0 teks gibberish AI, 0 3D glossy; garis tinta navy 90s cel & pencahayaan gouache konsisten.
- **Yang gagal / melenceng:** Referensi `STY-004` ikut membawa furnitur (meja/kursi) ke gambar baru jika tidak diblok secara eksplisit di prompt (`NO desk, NO chair, NO window`).

### Pelajaran
- Flow mendukung **minimal 5 referensi gambar sekaligus** di `Mode: Gambar` tetap **0 kredit**.
- Tidak perlu membuat referensi tampak depan polos/manekin: referensi 180° belakang + deskripsi ketat mencegah model berhalusinasi wajah.
- Untuk memisahkan karakter dari furnitur `STY-004`, tuliskan larangan furnitur eksplisit saat memakai `STY-004` sebagai style ref, atau buat Environment Plate di EXP-003 terlebih dahulu.
- **Berikutnya:** **EXP-003 — Master Environment Pack (0 kredit)** untuk latar era 2010–2014 Cileungsi–Bekasi (Kamar/Meja Kerja, Teras Cileungsi, Konter HP 2012, Jalanan Cileungsi–Bekasi).

## Rencana (belum dijalankan)

| ID | Tes | Mode | Estimasi kredit |
|---|---|---|---|
| EXP-001 | Gaya: 2–3 varian Analog 90s Cel | Gambar, Nano Banana Pro vs 2.1 | 0 (SELESAI) |
| EXP-001B | Penggantian style plate murni tanpa karakter (`STY-004`) | Gambar, Nano Banana 2.1 | 0 (SELESAI) |
| EXP-002 | Karakter Kaka & Moe: Strict 180° Faceless Pack + Uji Konsistensi Berdua | Gambar, Nano Banana 2.1 | 0 (SELESAI) |
| EXP-003 | Lokasi: meja kerja + teras, 3 sudut kamera per lokasi | Gambar | 0 |
| EXP-004 | Gambar → video: 1 frame awal | Video Frame, Omni 1.2 Flash **360p** 8 dtk | 8 |
| EXP-005 | Bandingkan model video, prompt sama | Veo 3.1 Lite vs Omni 1.2 720p | 10 + 24 |
| EXP-006 | Konsistensi via Bahan (karakter + lokasi) | Video Bahan, Omni 1.2 360p | 8–16 |
| EXP-007 | Multi-shot: frame awal/akhir + Scene Builder, cek extend | Frame + Adegan | ~30–50 |

Total estimasi: kurang dari 150 kredit sebelum mulai produksi B-roll.
