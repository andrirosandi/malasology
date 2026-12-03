# VISUAL_ASSET_LIBRARY.md

Indeks aset visual Content Lab (era kuliah 2010–2014, latar Cileungsi–Bekasi, gaya Analog 90s Cel Animation / Warm Sunlit 35mm).
Semua aset dibuat di **Google Flow** lalu diunduh ke lokal agar bisa dipakai ulang di Akun 2 & 3 serta DaVinci Resolve.

## 1. Style References
*Status: EXP-001B selesai (0 kredit). Inspeksi full-res (`768×1376`) oleh user menemukan hidung pada `STY-001` akibat frasa `"three-quarter rear view"`. Style reference diganti ke plate ruangan murni tanpa karakter: **`STY-004` (APPROVED)**.*

| ID | Nama | Model | Status | File Lokal | Catatan |
|---|---|---|---|---|---|
| STY-001 | Warm Sunlit 90s Cel — Clean Thin Ink | Nano Banana Pro | **REJECTED** | `assets/06-experiments/exp-001/variant_a_nanobananapro_clean.png` | **Gagal faceless** di full-res `768×1376`: hidung, pipi, dan tepi alis terlihat |
| STY-002 | Warm Sunlit 90s Cel — Textured Brush Ink | Nano Banana Pro | **REJECTED** | `assets/06-experiments/exp-001/variant_b_nanobananapro_textured.png` | Terlalu cat-air/buku cerita & sudut terlalu profil (gagal faceless) |
| STY-003 | Warm Sunlit 90s Cel — Clean Thin Ink (2.1) | Nano Banana 2.1 (Sedang) | **ARCHIVED** | `assets/06-experiments/exp-001/variant_c_nanobanana21_clean.png` | Gaya bagus, tapi ada tepi pipi/telinga + poster teks gibberish AI; diganti STY-004 |
| STY-004 | Warm Sunlit 90s Cel — Pure Environment Plate (No Character) | Nano Banana 2.1 (Sedang) | **APPROVED** | `assets/01-style/STY-004_2.1_PureStyle_90sCel.png` | Single-frame 9:16, 0 orang/wajah, 0 teks/poster, dinding plester Indonesia + stopkontak bulat, cahaya pagi hangat & bayangan biru-ungu |

## 2. Character References (Strict Faceless Safe-Angle Pack)

> **Aturan sudut & latar ketat (pasca-temuan EXP-001, EXP-002 & EXP-002B):**
> 1. DILARANG memakai `"three-quarter rear view"` karena memutar kepala ~45° dan memunculkan hidung/pipi. Juga **TIDAK membuat referensi wajah polos/manekin tampak depan**, karena berkesan horor, memancing kamera AI memutar ke depan, dan model video tetap berisiko mengarang mata/hidung. Gunakan hanya: `180° Dead-Center Back View`, `High Rear Over-the-Shoulder`, `Backlit Silhouette`, atau `Hands / Gesture Close-Up` (crop bawah dagu jika perlu sudut depan).
> 2. **Latar polos tanpa garis ukur:** Master karakter memakai **latar studio krem-putih polos (`#F6F3EC`)** tanpa furnitur/ruangan agar tidak membawa meja/ubin nyasar ke adegan baru, dan **dilarang memakai garis ukur/penggaris/angka tinggi** di dalam gambar karena rawan bocor sebagai teks/garis ke latar video. Selisih tinggi (**Kaka 165 cm vs Moe 170 cm**) dikunci lewat headroom konsisten + plate perbandingan berdua (`CHR-DUO-HEIGHT_Kaka165_Moe170`).

### Kaka (MC — 165 cm)
- **Profil:** Lahir 1992 (umur 18–22 di era 2010–2014), anak ke-3.
- **Visual:** Tinggi **165 cm** (~5 cm lebih pendek dari Moe), kurus, rambut keriting panjang sebahu (kadang digerai, kadang diikat santai), pembawaan santai/sedikit urakan.
- **Pakaian khas:** Kaos kasual (olive pudar polos), celana jeans charcoal longgar, sandal jepit gelap.
- **Aturan faceless:** Tidak ada mata, hidung, atau profil wajah terlihat. Selalu 180° dead-center back view, high rear over-the-shoulder, siluet backlit, atau close-up tangan.

| ID | Sudut | Rambut | Status | File Lokal |
|---|---|---|---|---|
| CHR-KAKA-01 | 180° Dead-Center Back View (full body, latar polos) | Digerai sebahu | **APPROVED** | `assets/02-characters/CHR-KAKA-01_Clean_LooseHair.png` |
| CHR-KAKA-02 | 180° Dead-Center Back View (full body, latar polos) | Diikat rendah santai | **APPROVED** | `assets/02-characters/CHR-KAKA-02_Clean_TiedHair.png` |
| CHR-KAKA-03 | High Rear Over-the-Shoulder (duduk/kerja) | Digerai / diikat | PENDING | — |
| CHR-KAKA-04 | Backlit Silhouette (berdiri/jalan) | Digerai sebahu | PENDING | — |
| CHR-KAKA-05 | Hands / Gesture Close-Up (cropped below chin) | — | PENDING | — |

### Moe (Adik laki-laki — 170 cm)
- **Profil:** Lahir 1995 (umur 15–19 di era 2010–2014), anak ke-4.
- **Visual:** Tinggi **170 cm** (~5 cm lebih tinggi dari Kaka), kurus, **rambut pendek rapi & stylish (modern tapered undercut/fade, gaya anak gaul 2012–2014)**, pembawaan lebih teratur, rapi, dan percaya diri dibanding Kaka.
- **Pakaian khas:** Kemeja oxford slate-blue pas badan lengan panjang digulung ke lengan bawah, jam tangan kiri, celana chinos dark navy slim, sneakers low-top.

| ID | Sudut | Status | File Lokal |
|---|---|---|---|
| CHR-MOE-01 | 180° Dead-Center Back View (full body, latar polos, stylish/gaul) | **APPROVED** | `assets/02-characters/CHR-MOE-01_Clean_StylishGaul.png` |
| CHR-MOE-02 | High Rear Over-the-Shoulder | PENDING | — |
| CHR-MOE-03 | Backlit Silhouette / Hands Close-Up | PENDING | — |

### Perbandingan Skala Tinggi & Uji Konsistensi Berdua

| ID | Deskripsi | Status | File Lokal |
|---|---|---|---|
| CHR-DUO-HEIGHT_Kaka165_Moe170 | Kaka (kiri, 165 cm) vs Moe (kanan, 170 cm) berdiri sejajar di latar polos tanpa garis ukur | **APPROVED** | `assets/02-characters/CHR-DUO-HEIGHT_Kaka165_Moe170.png` |
| TEST-002_KakaMoe_Porch_v2 | Kaka & Moe berdampingan di teras rumah Cileungsi sore hari (uji 3 referensi) | **APPROVED (TEST)** | `assets/06-experiments/exp-002/step_309_shot_2_exp002_2dv2_out1.png` |

## 3. Environment References (Latar Komplek 8 Rumah & Rumah 8 `6×14 m`, 2010–2014)

| ID | Lokasi | Suasana / Pencahayaan | Status | File Lokal |
|---|---|---|---|---|
| **ENV-TEASER-01_R8-Teras_Pagi** | Teras/carport Rumah 8 (*hook*, pagar hitam + motor bebek 2012 hadap Utara ke Rumah 2 & atap Masjid; sisi kanan terbuka ke jalan & Ruko 1) | Pagi Timur 90s cel (`768×1376`, 1:1 paint-over dari `PLATE-01_R8-Teras_Pagi.png` + `STY-004`) | **PENDING USER REVIEW** | `assets/03-environments/ENV-TEASER-01_R8-Teras_Pagi.png` |
| **ENV-TEASER-02_Komplek-Perempatan_Pagi** | Perempatan `+` komplek hadap Utara lurus tembus Jalan Utama (`Rumah → Got → Trotoar → Jalan`, inlet kanstin, sudut trotoar utuh, tiang PLN sudut saja) | Pagi Timur 90s cel (`768×1376`, 1:1 paint-over dari `PLATE-02_Komplek-Perempatan_Pagi.png` + `STY-004`) | **PENDING USER REVIEW** | `assets/03-environments/ENV-TEASER-02_Komplek-Perempatan_Pagi.png` |
| **ENV-TEASER-03_R8-RuangKeluarga_MejaKaka** | Interior Rumah 8 Ruang Tamu/Keluarga LOS (`2,7×6 m` ke Dapur terbuka, 2 jendela Timur, meja kayu Kaka + laptop 2012 + mug + buku + kasur lipat) | Pagi Timur 90s cel (`768×1376`, 1:1 paint-over dari `PLATE-03_R8-RuangKeluarga_MejaKaka.png` + `STY-004`) | **PENDING USER REVIEW** | `assets/03-environments/ENV-TEASER-03_R8-RuangKeluarga_MejaKaka.png` |
| **ENV-TEASER-04_R8-Teras_Sore** | Teras/carport Rumah 8 sore hari (geometri identik `ENV-TEASER-01`, langit senja keemasan Barat, lampu PJU menyala hangat) | Sore Barat 90s cel (`768×1376`, 1:1 paint-over dari `PLATE-04_R8-Teras_Sore.png` + `STY-004`) | **PENDING USER REVIEW** | `assets/03-environments/ENV-TEASER-04_R8-Teras_Sore.png` |
| **ENV-R8-TERAS_Hook** | Teras & carport Rumah 8 (*hook*, hadap Utara ke Rumah 2 & ujung atap Masjid; sisi kanan terbuka ke jalan vertikal & Ruko 1/Rumah 3; 0 pintu di dinding kiri) | Pagi Timur 90s cel (blockout 3D presisi + `image-generator` gaya `STY-004`, siap upload ke Flow) | **REJECTED (user: tidak sesuai denah)** | `assets/03-environments/ENV-R8-TERAS_Hook.jpg` |
| **ENV-R8-RUANGKELUARGA_Desk** | Ruang Tamu + Keluarga LOS Rumah 8 (`2,7×6 m` tembus Dapur; meja Kaka & kasur lipat di sisi kiri jendela Timur; pintu Kamar Caca → KM/WC → lorong terbuka Area Cuci di kanan) | Pagi Timur 90s cel (blockout 3D presisi + `image-generator` gaya `STY-004`, siap upload ke Flow) | **REJECTED (user: tidak sesuai denah)** | `assets/03-environments/ENV-R8-RUANGKELUARGA_Desk.jpg` |
| **ENV-KOMPLEK-PEREMPATAN** | Perempatan `+` komplek hadap Utara lurus tembus Jalan Utama (Masjid depan-kiri, Ruko 1–4 depan-kanan, Rumah 2 & 3 hadap Selatan) | Pagi Timur 90s cel (blockout 3D presisi + `image-generator` gaya `STY-004`, siap upload ke Flow) | **REJECTED (user: tidak sesuai denah)** | `assets/03-environments/ENV-KOMPLEK-PEREMPATAN.jpg` |
| **ENV-RUKO-ATK_Moe** | Fasad Ruko 2 (ATK & Fotokopi Moe, Ruko 1 Swalayan di kanan/Barat, Ruko 3 rolling door tutup di kiri/Timur — sudah di-flip sesuai `MAP-2D-V3`) | Pagi hangat 90s cel, papan nama polos | **UNVERIFIED** *(belum dicek user terhadap denah)* | `assets/03-environments/ENV-RUKO-ATK_Moe.jpg` |
| **ENV-MASJID-Komplek** | Sisi Timur Masjid Komplek (atap limas hijau 2 tingkat, serambi + sandal, tempat wudu, halaman rumput) | Pagi hangat 90s cel | **APPROVED** *(di `03 Environments` Flow)* | `assets/03-environments/ENV-MASJID-Komplek.jpg` |
| **ENV-TAMAN-Buntu** | Jalan buntu Timur & Taman warga (4 kavling tak terjual: rumput alami, pohon peneduh, bangku kayu, tembok batas proyek gagal jadi) | Pagi hangat 90s cel | **APPROVED** *(di `03 Environments` Flow)* | `assets/03-environments/ENV-TAMAN-Buntu.jpg` |
| ENV-TERAS-01_v2 / 02_v2 | Teras pre-`MAP-2D-V3` (masih ada pohon pisang & tembok tetangga di kanan) | Pagi hangat 90s cel | **SUPERSEDED** *(oleh `ENV-R8-TERAS_Hook`)* | `assets/03-environments/ENV-TERAS-01_v2_PorchWide.jpg` |
| ENV-TERAS-01/02/03 (v1) | Teras lama dengan meja belajar & laptop di teras | Pagi hangat 90s cel | **REJECTED** *(tidak realistis)* | `assets/06-experiments/exp-003-rejected-porch-desk/` |
| Flow Env Batch 1 (v1) | 3 env buatan langsung Flow (`R8-TERAS`, `R8-RUANGKELUARGA`, `KOMPLEK-PEREMPATAN` v1) | Pagi hangat 90s cel | **REJECTED** *(salah pintu kiri, sekat palsu, & Ruko menutup jalan keluar)* | `assets/06-experiments/exp-env-flow-rejected/` |
| ENV-ROAD-COMMUTE | Jalanan Cileungsi–Bekasi | Pagi/sore, motor, suasana pinggiran Jabodetabek | PENDING | — |
| ENV-CAMPUS-BEKASI | Area kampus / parkiran / kantin Bekasi | Siang/sore hangat | PENDING | — |

## 4. Site Maps (Denah Kawasan 2D), Floorplan Rumah 8, & Test Outputs

| ID | Deskripsi | Model / Mode | Status | File Lokal |
|---|---|---|---|---|
| MAP-2D-V3_Final_Plus8Houses_90sCel | Denah kawasan 2D final gaya **90s Cel** (Utara = Atas, `+` buntu, Masjid 2 pintu Utara & Timur, 4 Ruko, **8 rumah dalam 4 pasang kopel mirror**, Taman pepohonan alami) | Gambar, Nano Banana 2.1 (Tinggi), 1:1 (ref: `BLUEPRINT_Neighborhood_8Houses`) | **APPROVED (FINAL 90s CEL)** | `assets/06-experiments/map-2d/MAP-2D-V3_Final_Plus8Houses_90sCel.jpg` |
| HOUSE-8_Floorplan_6x14_90sCel | Denah interior **Rumah 8 (`6×14 m`, 2 kamar + lorong samping `0,75 m`, Kaka & Moe di Ruang Tamu/Keluarga)** gaya **90s Cel** tanpa furnitur & 0 teks | Gambar, Nano Banana 2.1 (Tinggi), 9:16 (ref: `BLUEPRINT_House8_6x14`) | **APPROVED (FINAL 90s CEL)** | `assets/06-experiments/map-2d/HOUSE-8_Floorplan_6x14_90sCel.jpg` |
| BLUEPRINT_Neighborhood_8Houses | Blueprint vektor presisi skala meter (`1:1`) kawasan 8 rumah kopel mirror | SVG + PNG lokal | **APPROVED (MASTER BLUEPRINT)** | `assets/06-experiments/map-2d/BLUEPRINT_Neighborhood_8Houses.png` |
| BLUEPRINT_House8_6x14 | Blueprint vektor presisi berlabel (`6×14 m`, 2 kamar, pintu pojok Cuci, pagar Parkir) | SVG + PNG lokal | **APPROVED (MASTER BLUEPRINT)** | `assets/06-experiments/map-2d/BLUEPRINT_House8_6x14.png` |
| MAP-2D-ALT-A_LShape | Denah 2D tampak atas Alternatif A (Jalan L + 4 ruko depan + masjid + lapangan) | Gambar, Nano Banana 2.1 (Tinggi), 1:1 | **ARCHIVED (Tahap 1)** | `assets/06-experiments/map-2d/MAP-2D-ALT-A_LShape.jpg` |
| MAP-2D-ALT-B_Loop | Denah 2D tampak atas Alternatif B (Loop asimetris) | Gambar, Nano Banana 2.1 (Tinggi), 1:1 | **ARCHIVED (Tahap 1)** | `assets/06-experiments/map-2d/MAP-2D-ALT-B_Loop.jpg` |
| MAP-2D-V2_8Houses_DeadEnd | Denah 2D revisi Tahap 2 (digantikan oleh `MAP-2D-V3_Final_Plus8Houses`) | Gambar, Nano Banana 2.1 (Tinggi), 1:1 | **ARCHIVED (Tahap 2)** | `assets/06-experiments/map-2d/MAP-2D-V2_8Houses_DeadEnd.jpg` |
| EXP-004_TerasWide_Omni360p | Klip tes video pertama (`8 dtk`, `360p`, `8 kredit`, dari `ENV-TERAS-01_WideOut` v1) | Video Frame, Omni 1.2 Flash | **TEST OUTPUT** | `assets/06-experiments/exp-004/EXP-004_TerasWide_Omni360p.mp4` |

## 5. Master Plates / Reusable B-Roll / Approved Outputs
*Belum ada (Master Plates Teaser #1 & produksi klip video 720p siap dibuat setelah evaluasi denah kawasan selesai).*

