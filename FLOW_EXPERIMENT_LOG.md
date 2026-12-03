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

## EXP-002B — Master Karakter Latar Polos (Kaka 165 cm / Moe 170 cm) & Konfigurasi `Memori` Agen Flow
- **Tanggal:** 2026-12-02 17:10–17:37 WIB
- **Project Flow:** `Content Lab — Master Assets`
- **Tujuan:** Mengganti master karakter EXP-002 yang masih membawa meja/dinding kamar menjadi latar krem-putih polos (`#F6F3EC`) bebas furnitur/garis ukur, menetapkan skala tinggi **Kaka 165 cm vs Moe 170 cm**, membuat 1 plate perbandingan tinggi berdua, dan mengisi **`Setelan agen` -> `Memori`** agar Agen Flow konsisten.
- **Fitur diuji:** `Mode: Gambar` (`🍌 Nano Banana 2.1` `Sedang`, `9:16`, `x2`), `Agen Flow` -> `Setelan agen` (`Default gambar/video 9:16`, `Konfirmasi Selalu`, 4 kartu `Memori` + multi-referensi `+ Tambahkan referensi` + persistensi setelah tutup-buka panel).
- **Kredit sebelum / sesudah:** **1.050 / 1.050** (0 kredit terpakai untuk seluruh 4 run / 8 gambar + konfigurasi `Memori`).

### Hasil Tiap Sub-Run (`9:16`, `Nano Banana 2.1`, 0 kredit)

| Sub-Run | Referensi | Output Terpilih & File Lokal | Evaluasi Konkret |
|---|---|---|---|
| **2B-1 — Kaka 165 cm Loose** | `STY-004` (style only; larang ruangan) | `CHR-KAKA-01_Clean_LooseHair` (`assets/02-characters/CHR-KAKA-01_Clean_LooseHair.png`) | **LOLOS.** Latar `#F6F3EC` bersih total (0 meja/ubin/garis), proporsi ringkas 165 cm dengan headroom lega, rambut keriting sebahu, 100% faceless 180°. |
| **2B-2 — Kaka 165 cm Tied** | **Hanya `CHR-KAKA-01_Clean_LooseHair`** (tanpa `STY-004`) | `CHR-KAKA-02_Clean_TiedHair` (`assets/02-characters/CHR-KAKA-02_Clean_TiedHair.png`) | **LOLOS SEMPURNA.** Skala, lipatan baju, jeans, sandal, posisi berdiri, dan latar polos identik 1:1 dengan `CHR-KAKA-01` — hanya rambut yang berubah jadi cepol rendah dengan helaian keriting di tengkuk. 100% faceless. |
| **2B-3 — Moe 170 cm Stylish/Gaul** | `STY-004` (style only; larang ruangan) | `CHR-MOE-01_Clean_StylishGaul` (`assets/02-characters/CHR-MOE-01_Clean_StylishGaul.png`) | **LOLOS.** Latar polos bersih (0 furnitur/garis), undercut fade rapi + rambut atas bervolume stylish, kemeja oxford slate-blue lengan digulung, jam tangan kiri, chinos navy slim, sneakers gelap sol putih. 100% faceless 180°. |
| **2B-4 — Duo Height Plate (165 vs 170)** | `CHR-KAKA-01_Clean_LooseHair` + `CHR-MOE-01_Clean_StylishGaul` | `CHR-DUO-HEIGHT_Kaka165_Moe170` (`assets/02-characters/CHR-DUO-HEIGHT_Kaka165_Moe170.png`) | **LOLOS.** Output 2 dipilih karena selisih tinggi paling akurat (~5 cm, puncak kepala Kaka sejajar telinga/belakang kepala Moe — Output 1 terlalu ekstrem ~15 cm). 0 trait bleeding, 0 garis ukur/teks, 100% faceless. |

### Konfigurasi `Setelan agen` & `Memori` (Terverifikasi Tersimpan)
- `Konfirmasi sebelum membuat`: **`Selalu`** (aman dari potong kredit video otomatis).
- `Default gambar`: `🍌 Nano Banana 2.1`, **`9:16`**, `2 output`.
- `Default video`: `Omni 1.2 Flash`, **`9:16`**, `1 output`.
- **4 kartu `Memori` aktif (`Gunakan memori` ON):** `Visual Style — Warm Sunlit 90s Cel` (1 ref), `Aturan Faceless 180° Ketat` (0 ref), `Karakter: Kaka (165 cm, MC)` (2 ref), `Karakter: Moe (170 cm, Adik)` (2 ref). Backup lengkap di [FLOW_MEMORY_BACKUP.md](FLOW_MEMORY_BACKUP.md).

### Pelajaran
- Untuk variasi karakter (`CHR-KAKA-01` -> `CHR-KAKA-02`), melampirkan **hanya karakter master tanpa `STY-004`** menghasilkan konsistensi pose/proporsi nyaris 1:1 tanpa risiko ruangan ikut terbawa.
- Satu kartu `Memori` di `Agen Flow` mendukung **multi-referensi gambar** dan bertahan setelah panel ditutup/dibuka ulang, namun **hanya berlaku per project dan khusus `Agen Flow`** (saat pindah ke Akun 2 tgl 5 Des harus di-input ulang dari `FLOW_MEMORY_BACKUP.md`).
- **Berikutnya:** **EXP-003 — Master Environment Pack (0 kredit)** untuk latar era 2010–2014 Cileungsi–Bekasi.

## EXP-003 — Master Environment Pack `ENV-TERAS` (SELESAI)
- **Tanggal:** 2026-12-02 18:31–23:53 WIB
- **Project Flow:** `Content Lab — Master Assets`
- **Tujuan:** Membangun 3 sudut kamera konsisten lokasi utama Teaser #1 (**Teras & Halaman Depan Rumah Cileungsi 2010–2014**) gaya `STY-004`, 0 orang, 0 teks/plat acak.
- **Model & Mode:** `Mode: Gambar`, `🍌 Nano Banana 2.1` (`Tingkat penalaran: Sedang`), `9:16`, `x2`.
- **Kredit sebelum / sesudah:** **1.050 / 1.050** (0 kredit terpakai).

### Hasil (Diinspeksi Langsung)
1. **Run 3A — `ENV-TERAS-01_WideOut` (Ref: `STY-004`):**
   - File: `assets/03-environments/ENV-TERAS-01_WideOut.png` (di Flow `Favorit`, masuk koleksi `03 Environments`).
   - Evaluasi: 0 orang, 0 teks/poster, plat motor bebek polos tanpa angka acak, meja kayu + laptop tebal 2012 + buku spiral + mug keramik cokelat di kiri teras, ubin bermotif, gerbang besi rendah & jalanan Cileungsi hangat 90s cel.
2. **Run 3B — `ENV-TERAS-02_TableCorner` (Ref: hanya `ENV-TERAS-01_WideOut`):**
   - File: `assets/03-environments/ENV-TERAS-02_TableCorner.png` (`step_497_shot_1_exp003_teras2_out1.png`).
   - Evaluasi: Konsistensi 1:1 tinggi (meja kayu, kursi, laptop 2012, buku, mug, ubin, pilar, dan motor bebek di belakang semuanya cocok dengan `ENV-TERAS-01`, framing lebih fokus ke sudut meja). Sudah di-rename `ENV-TERAS-02_TableCorner`, `Favorit`, dan masuk `03 Environments` (duplikat `Empty porch table with laptop` dipindah ke `Sampah`).
3. **Run 3C — `ENV-TERAS-03_GateYard` (Ref: hanya `ENV-TERAS-01_WideOut`):**
   - File: `assets/03-environments/ENV-TERAS-03_GateYard.jpg` (di Flow `Favorit`, masuk koleksi `03 Environments`; total koleksi `03 Environments` = **3**).
   - Evaluasi: Single-frame 9:16 bersih, 0 orang, 0 teks/gibberish, plat motor polos tanpa angka acak, ubin/meja/laptop/gerbang/motor bebek konsisten 1:1 dengan `ENV-TERAS-01_WideOut`.
4. **Kartu `Memori` ke-5 (`Agen Flow`):** Ditambahkan kartu `Lokasi: Teras Rumah Cileungsi (2010-2014)` dengan 3 referensi (`ENV-TERAS-01_WideOut`, `ENV-TERAS-02_TableCorner`, `ENV-TERAS-03_GateYard`) dan terverifikasi tersimpan permanen (`Gunakan memori` = ON).

## EXP-004 — Tes Video Pertama: Image-to-Video 1 Frame Awal (`Omni 1.2 Flash 360p`)
- **Tanggal:** 2026-12-02 23:53–2026-12-03 00:02 WIB
- **Project Flow:** `Content Lab — Master Assets`
- **Tujuan:** Menguji fitur `Mode: Video` (`Frame`, `Awal`) pada biaya termurah, memverifikasi konsumsi kredit aktual, kualitas gerak & konsistensi 90s cel, status audio, dan mengecek apakah UI `Perpanjang video` (Extend) / Scene Editor muncul setelah klip dibuat.
- **Model & Mode:** `Mode: Video`, jenis `Frame`, `Omni 1.2 Flash`, `360p`, `8 dtk`, `9:16`, `x1`.
- **Prompt:** `Subtle slow cinematic push-in across the quiet Indonesian porch in warm morning sunlight. Gentle morning breeze moves the tree leaves outside the low iron gate and lightly stirs the hanging porch details. Warm 90s Japanese cel animation aesthetic with subtle 35mm film grain, steady geometry, no people appearing, no text.`
- **Referensi:** `ENV-TERAS-01_WideOut` di slot `Awal`.
- **Kredit sebelum / sesudah:** **1.050 / 1.042** (**8 kredit** terpakai, sesuai estimasi UI).
- **File lokal:** `assets/06-experiments/exp-004/EXP-004_TerasWide_Omni360p.mp4` (`2,735,034` bytes).
- **Hasil & Evaluasi:**
  - **Gerak & Kontinuitas:** Push-in sinematik halus dan stabil selama 8 detik melintasi teras menuju meja, laptop, buku, cangkir (dengan uap tipis naik), motor bebek, dan gerbang.
  - **Konsistensi Gaya & Kebersihan:** Gaya 90s cel, cahaya pagi hangat, dan bayangan biru-ungu terjaga rapi; 0 orang muncul, 0 teks/gibberish, plat motor tetap polos.
  - **UI Extend / Timeline Terverifikasi:** Membuka klip masuk ke Video/Scene Timeline Editor (`/edit/<id>`, timeline `00–15s`). Klik `+` (`Tambahkan klip`) di ujung klip memunculkan menu **`Tambahkan klip`** dan **`Perpanjang video`** (Extend), plus tombol **`Pisahkan klip`**, **`Simpan frame`**, dan kolom edit video **`Ketik petunjuk untuk mengedit video ini…`**.
  - **Audio:** Tombol `Bisukan` di player aktif (unmuted by default), namun audio belum bisa diverifikasi isinya via browser headless.
- **Berikutnya:** **EXP-005** (bandingkan `Veo 3.1 Lite` 10 kredit vs `Omni 1.2 Flash 720p` 24 kredit pada adegan berkarakter untuk Teaser #1).

## EXP-003R — Revisi Realitas Teras Indonesia (`ENV-TERAS` v2)
- **Tanggal:** 2026-12-03 00:08–00:22 WIB
- **Project Flow:** `Content Lab — Master Assets`
- **Tujuan:** Mengganti aset `ENV-TERAS` v1 yang tidak realistis (ada meja belajar & laptop di teras terbuka) dengan teras rumah Indonesia yang autentik tanpa carryover furnitur dari `STY-004`.
- **Model & Mode:** `Mode: Gambar`, `🍌 Nano Banana 2.1` (`Tingkat penalaran: Sedang`), `9:16`, `x2`, **tanpa referensi `STY-004`** untuk sudut pertama (`ENV-TERAS-01_v2_PorchWide`), lalu dirantai ke `ENV-TERAS-02_v2_GateYard`.
- **Kredit sebelum / sesudah:** **1.042 / 1.042** (`0 kredit` terpakai).
- **File lokal:** `assets/03-environments/ENV-TERAS-01_v2_PorchWide.jpg` & `assets/03-environments/ENV-TERAS-02_v2_GateYard.jpg` (aset lama v1 dipindah ke `assets/06-experiments/exp-003-rejected-porch-desk/` dan `Sampah` di Flow).
- **Hasil & Evaluasi:** 100% realistis rumah Indonesia (keramik bermotif, rak sandal plastik + keset, meteran PLN, kursi rotan & meja kopi kecil mepet dinding, pot terakota, carport semen, motor bebek plat polos, pagar besi, rumah tetangga & kabel tiang listrik di gang); nol meja belajar/laptop, nol orang, nol teks. Kartu `Memori` ke-5 di `Agen Flow` sudah diperbarui ke aset v2.

## EXP-MAP-2D — Eksplorasi Denah Kawasan 2D Tampak Atas (Tahap 1 & 2)
- **Tanggal:** 2026-12-03 01:11–01:40 WIB
- **Project Flow:** `Content Lab — Master Assets`
- **Tujuan:** Merancang tata letak 2D kawasan hunian Malasology (*perumahan kecil lama terbuka bernuansa kampung* dengan lore **"perumahan nggak jadi / jalan buntu modal habis"**).
- **Model & Mode:** `Mode: Gambar`, `🍌 Nano Banana 2.1` (**`Tingkat penalaran: Tinggi`**, terverifikasi tetap `0 kredit`), `1:1`, `x2`, 0 referensi.
- **Kredit sebelum / sesudah:** **1.042 / 1.042** (`0 kredit` terpakai).
- **File lokal:**
  - `assets/06-experiments/map-2d/MAP-2D-ALT-A_LShape.jpg` (Alternatif A — Jalan L + ujung buntu)
  - `assets/06-experiments/map-2d/MAP-2D-ALT-B_Loop.jpg` (Alternatif B — Loop asimetris)
  - `assets/06-experiments/map-2d/MAP-2D-V2_8Houses_DeadEnd.jpg` (Revisi Tahap 2 sesuai arahan user: depan `4 Ruko -> Gate -> Masjid`, `Lapangan` di belakang masjid, jalan belok kiri ke `Jalan Buntu`, target `8 rumah` dengan `R5` dihapus)
- **Hasil & Evaluasi Jujur (`MAP-2D-V2_8Houses_DeadEnd.jpg`):**
  - Urutan depan (`4 ruko` + parkir → `Gate` → `Masjid`), `Lapangan` di belakang masjid, jalan belok kiri ke `Jalan Buntu` di lahan kosong, serta kebersihan (`0` manusia, `0` hewan, `0` kendaraan, `0` teks) **sudah tepat**.
  - **Catatan minor:** Masih ter-generate **9 rumah** vs target **8 rumah**, atap belum seragam, dan masjid agak besar → disempurnakan di `EXP-MAP-2D-V3`.

## EXP-MAP-2D-V3 — Finalisasi Denah Kawasan (`+` Buntu, 8 Rumah Seragam) & Layout Rumah 8 (`6×14 m`)
- **Tanggal:** 2026-12-03 12:52–13:12 WIB
- **Project Flow:** `Content Lab — Master Assets`
- **Tujuan:** Mengunci denah 2D kawasan sesuai sketsa grid user (Utara = Atas, jalan `+` buntu, Masjid kiri-atas + 4 Ruko kanan-atas, **tepat 8 rumah** dengan **atap genteng developer seragam**, 4 kavling tak terjual/Taman kanan-bawah) serta membuat denah interior cutaway **Rumah 8 (`6×14 m`, 1 lantai, 3 kamar, Kaka & Moe sekamar)**.
- **Model & Mode:** `Mode: Gambar`, `🍌 Nano Banana 2.1` (`Tingkat penalaran: Tinggi`), `x2`, 0 referensi (`1:1` untuk peta kawasan, `9:16` memanjang untuk floorplan `6×14 m`).
- **Kredit sebelum / sesudah:** **1.042 / 1.042** (`0 kredit` terpakai di seluruh 4 run).
- **Iterasi & Pelajaran Penting:**
  - Run A1 (`1:1`) menghasilkan 10 rumah (blok kiri-bawah tergambar 2 baris) dan Run B1 (`1:1`) membuat rumah terlihat kotak — diperbaiki di Run A2 (memaksa 1 baris saja di kiri-bawah) dan Run B2 (ganti rasio ke **`9:16`** untuk proporsi `6×14 m` memanjang).
- **File lokal terpilih (diinspeksi langsung):**
  - `assets/06-experiments/map-2d/BLUEPRINT_Neighborhood_8Houses.png` & `BLUEPRINT_House8_6x14.png` — Blueprint vektor presisi skala meter (`SVG` + `PNG`) dibuat lokal sebelum di-upload ke Flow sebagai referensi.
  - `assets/06-experiments/map-2d/MAP-2D-V3_Final_Plus8Houses_90sCel.jpg` — **APPROVED (90s Cel):** Tepat **8 rumah** dalam **4 pasang kopel mirror (`1–2`, `3–4`, `5–6`, `7–8`)** dengan atap genteng seragam & lorong samping `0,75 m`, jalan `+` buntu, Masjid kiri-atas **2 pintu (Utara & Timur)**, 4 Ruko kanan-atas, Taman alami (pepohonan organik, rumput, jalan setapak, bangku kayu), 0 teks/orang/kendaraan.
  - `assets/06-experiments/map-2d/HOUSE-8_Floorplan_6x14_90sCel.jpg` — **APPROVED (90s Cel):** Proporsi `6×14 m` (`9:16`) gaya 90s Cel tanpa furnitur & 0 teks; lorong samping `0,75 m` dengan batu pijakan & tanaman, 2 kamar (Kamar Ortu & Kamar Caca), KM/WC, Area Cuci berpintu pojok ke lorong samping & los tanpa pintu ke Dapur, serta Ruang Tamu + Keluarga los (tempat tidur & aktivitas Kaka & Moe).

## EXP-ENV-V3 — Environment Asset Pack Akurat Sesuai `MAP-2D-V3` & `HOUSE-8`
- **Tanggal:** 2026-12-03 22:41–23:27 WIB
- **Kredit sebelum / sesudah:** **1.042 / 1.042** (`0 kredit` Flow terpakai).
- **Temuan Kritis (Audit Pekerjaan Flow Batch 1):**
  - Meng-generate environment kompleks langsung dari teks di Google Flow merusak konsistensi spasial: `ENV-R8-TERAS_Hook` v1 salah menaruh pintu di dinding kiri & jalan menyamping ke kanan; `ENV-R8-RUANGKELUARGA_Desk` v1 membuat sekat dinding palsu; `ENV-KOMPLEK-PEREMPATAN` v1 menaruh deretan Ruko melintang menutup ujung jalan keluar (padahal seharusnya jalan lurus terbuka ke Jalan Utama dengan Masjid di kiri & Ruko di kanan). Ketiganya ditolak dan diarsipkan ke `assets/06-experiments/exp-env-flow-rejected/`.
  - Sebaliknya, 3 aset Batch 2 dari Flow (`ENV-TAMAN-Buntu`, `ENV-MASJID-Komplek`, dan `ENV-RUKO-ATK_Moe` yang sudah di-flip horizontal agar Ruko 1 Swalayan di kanan/Barat & Ruko 3 tutup di kiri/Timur) akurat dan dipertahankan.
- **Solusi Presisi (Blockout 3D dari SVG Blueprint → `image-generator` gaya `STY-004`):**
  - Dibuat proyektor perspektif 3D matematis langsung dari koordinat meter `BLUEPRINT_Neighborhood_8Houses.svg` & `BLUEPRINT_House8_6x14.svg`, lalu dirender ke gaya `STY-004` via `image-generator`:
    1. `assets/03-environments/ENV-R8-TERAS_Hook.jpg` — 0 pintu di dinding kiri, rak sandal, motor bebek plat polos, seberang Rumah 2 + puncak atap hijau Masjid, kanan terbuka ke jalan vertikal & Ruko 1/Rumah 3.
    2. `assets/03-environments/ENV-R8-RUANGKELUARGA_Desk.jpg` — ruang LOS lurus tanpa sekat tembus Dapur di belakang; 2 jendela Timur + meja Kaka + kasur lipat di kiri; sofa + pintu Kamar Caca → KM/WC → lorong terbuka Area Cuci di kanan.
    3. `assets/03-environments/ENV-KOMPLEK-PEREMPATAN.jpg` — jalan lurus **terbuka** tembus Jalan Utama (nol Ruko menutup jalan); kiri Rumah 2 + Masjid atap limas hijau; kanan pojok Taman + Rumah 3 + Ruko 1 di depan-kanan.
- **Berikutnya:** Upload 3 aset `v2` + `ENV-RUKO-ATK_Moe` (flipped) ke koleksi `03 Environments` di Flow (dan bersihkan 3 versi lama yang salah), buat **Master Plates Teaser #1**, lalu mulai **produksi video 720p**.

## Rencana (belum dijalankan)

| ID | Tes | Mode | Estimasi kredit |
|---|---|---|---|
| EXP-001 | Gaya: 2–3 varian Analog 90s Cel | Gambar, Nano Banana Pro vs 2.1 | 0 (SELESAI) |
| EXP-001B | Penggantian style plate murni tanpa karakter (`STY-004`) | Gambar, Nano Banana 2.1 | 0 (SELESAI) |
| EXP-002 | Karakter Kaka & Moe: Strict 180° Faceless Pack + Uji Konsistensi Berdua | Gambar, Nano Banana 2.1 | 0 (SELESAI) |
| EXP-002B | Master karakter latar polos (Kaka 165 cm / Moe 170 cm), duo scale plate, & setup `Memori` Flow | Gambar + Setelan agen | 0 (SELESAI) |
| EXP-003 / 003R | Lokasi `ENV-TERAS` realistis v2 + Kartu `Memori` ke-5 | Gambar | 0 (SELESAI) |
| EXP-004 | Gambar → video: 1 frame awal (`Omni 1.2 Flash 360p 8 dtk`) | Video Frame | 8 (SELESAI) |
| EXP-MAP-2D | Denah kawasan 2D tampak atas (Alternatif A/B + Revisi V2) | Gambar (`Tinggi`, `1:1`) | 0 (SELESAI) |
| EXP-005 | Bandingkan model video 720p vs Lite (`Veo 3.1 Lite` vs `Omni 1.2 Flash 720p`) | Video Frame | 10 + 24 |
| EXP-006 | Konsistensi via Bahan (karakter + lokasi, langsung 720p) | Video Bahan, Omni 1.2 720p | 24 |
| EXP-007 | Multi-shot: frame awal/akhir + Scene Builder + Perpanjang video | Frame + Adegan | ~48–72 |

Total estimasi: kurang dari 150 kredit sebelum mulai produksi B-roll.
