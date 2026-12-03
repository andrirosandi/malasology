# CREDIT_PLAN.md

## Ringkasan 3 Akun (total 3.150 kredit awal)

| Akun | Saldo Awal | Saldo Terkini | Tenggat | Peran |
|---|---|---|---|---|
| Akun 1 (`andri.whatsapp.001@gmail.com`) | 1.050 | **1.042** *(per 2026-12-03)* | **Target habis 5 Des 2026** (UI: reset 9 Des) | Riset Flow, kunci style, buat ingredients & denah (gratis), tes video 720p, Teaser #1 & awal bank B-roll |
| Akun 2 | 1.050 | **1.050** | **Habis 9 Des 2026** | Produksi klip video cerita & perluasan bank B-roll (pakai aset hasil download dari Akun 1) |
| Akun 3 | 1.050 | **1.050** | **~1 bulan lagi (Jan 2027)** | Cadangan produksi lanjutan Content Lab |

Strategi: **berurutan** (Akun 1 selesai 5 Des -> pindah Akun 2 tgl 5–9 Des -> Akun 3 sesudahnya).
**Arahan User (2026-12-03):** Ada **~2.092 kredit** lintas Akun 1 & 2 yang harus dihabiskan sebelum 9 Des — **jangan terlalu berhemat** dengan 360p setelah uji awal `EXP-004` berhasil; langsung utamakan kualitas produksi **720p** (`Omni 1.2 Flash 720p` 24 kredit / `Veo 3.1 Lite` 10 kredit), namun **tetap catat setiap penggunaan kredit** (saldo sebelum & sesudah) di buku kas di bawah ini.

---

## Buku Kas Penggunaan Kredit (Running Ledger)

| Tanggal (WIB) | Akun | ID Eksperimen / Produksi | Model & Setting | Biaya | Saldo Sebelum | Saldo Sesudah | Status / Output |
|---|---|---|---|---|---|---|---|
| 2026-12-02 | Akun 1 | `EXP-000` (Recon UI) | Read-only | 0 | 1.050 | 1.050 | Selesai |
| 2026-12-02 | Akun 1 | `EXP-001` & `EXP-001B` (Style) | Gambar `Nano Banana Pro` / `2.1` | 0 | 1.050 | 1.050 | `STY-004` disetujui |
| 2026-12-02 | Akun 1 | `EXP-002` & `EXP-002B` (Karakter) | Gambar `Nano Banana 2.1` (6+4 run) | 0 | 1.050 | 1.050 | Master Kaka & Moe + 4 Memori |
| 2026-12-02 | Akun 1 | `EXP-003` (Teras v1 + Memori 5) | Gambar `Nano Banana 2.1` (3 run) | 0 | 1.050 | 1.050 | Diganti di `EXP-003R` (kurang realistis) |
| 2026-12-03 | Akun 1 | `EXP-004` (Tes video 1 frame) | Video Frame `Omni 1.2 Flash 360p 8 dtk` | **8** | 1.050 | **1.042** | `EXP-004_TerasWide_Omni360p.mp4` |
| 2026-12-03 | Akun 1 | `EXP-003R` (Teras v2 realistis) | Gambar `Nano Banana 2.1` (2 run) | 0 | 1.042 | 1.042 | `ENV-TERAS-01_v2` & `02_v2` |
| 2026-12-03 | Akun 1 | `EXP-MAP-2D` (Denah kawasan 2D) | Gambar `Nano Banana 2.1` (`Tinggi`, `1:1`) | 0 | 1.042 | 1.042 | `ALT-A`, `ALT-B`, `V2_8Houses_DeadEnd` |
| 2026-12-03 | Akun 1 | `EXP-MAP-2D-V3` (Denah final + Rumah 8) | Gambar `Nano Banana 2.1` (`Tinggi`, `1:1` & `9:16`, 4 run) | 0 | 1.042 | 1.042 | `MAP-2D-V3_Final_Plus8Houses` & `HOUSE-8_Floorplan_6x14` |

## Tarif dari UI (2026-12-02)

| Model | Setting | Kredit | Kredit/detik |
|---|---|---|---|
| Nano Banana (Pro / 2 Lite / 2.1) | Gambar | 0 | gratis |
| Omni 1.2 Flash | 360p 8 dtk | 8 | 1,0 |
| Omni 1.2 Flash | 720p 3 dtk | 9 | 3,0 |
| Omni 1.2 Flash | 720p 8 dtk | 24 | 3,0 |
| Omni 1.2 Flash | 720p 15 dtk | 60 | 4,0 |
| Veo 3.1 Lite | default | 10 | belum diketahui |
| Omni 1.1 / Veo 3.1 Fast / Quality | — | 12 / 20 / 100 | **dihentikan 5 Des** |

## Alokasi Akun 1 (1.050 kredit, 2–5 Des)

| Blok | Fokus | Kredit |
|---|---|---|
| 0. Style & Ingredients (Gambar) | Tes style (EXP-001), Karakter Kaka & Moe (EXP-002), Lokasi Cileungsi/Bekasi era 2010–2014 (EXP-003) | 0 |
| A. Tes kemampuan video | EXP-004 s/d EXP-007: Image-to-Video, Omni 360p vs 720p vs Veo Lite, Bahan, Frame awal/akhir, Scene Builder | ~100 |
| B. Uji konsistensi di video | Uji Kaka, Moe, dan lokasi utama dalam klip gerak (2–3 klip per aset) | ~250 |
| C. Bank B-roll 9:16 reusable | Klip atmosfer & aksi faceless era 2010–2014 (meja kerja, teras rumah Cileungsi, jalanan Cileungsi–Bekasi, konter HP) | ~550 |
| D. Cadangan / retry | Untuk eksperimen gagal atau revisi prompt | ~150 |
| **Total Akun 1** | | **1.050** |

## Jadwal Akun 1

| Tanggal | Target | Kredit kumulatif |
|---|---|---|
| 2 Des | Setup git, EXP-001 (style), mulai EXP-002 (karakter) | 0 |
| 3 Des | Selesaikan EXP-002 & EXP-003 (ingredients gambar) + Blok A (tes video) | ~100 |
| 4 Des | Blok B (uji konsistensi video) + mulai Blok C (B-roll) | ~600 |
| 5 Des | Habiskan sisa Akun 1 untuk Blok C, download semua aset, siap pindah ke Akun 2 | 1.050 |
