# FLOW_LIMITATIONS.md

## Pertanyaan terbuka (perlu jawaban user)

1. **Selisih kredit — TERJAWAB:** User memiliki 3 akun Flow masing-masing 1.050 kredit (total **3.150 kredit**). Akun 1 (`andri.whatsapp.001@gmail.com`) target habis maks 5 Des; Akun 2 habis 9 Des; Akun 3 aktif ~1 bulan.
2. **"Direset" ≠ "hangus"?** UI menulis *reset*, bukan *expire*. Kalau kuota memang di-reset bulanan, sisa saldo kemungkinan hilang pada tanggal reset. Akun 1 tetap dihabiskan sebelum 5 Des sesuai keputusan user.

## Batasan yang terlihat di UI

- Video hanya **16:9 dan 9:16**, resolusi maksimal yang tampil **720p** (Omni). Untuk DaVinci 1080x1920 perlu upscale.
- **Omni 1.1 Flash, Veo 3.1 Fast, dan Veo 3.1 Quality dihentikan 5 Des 2026.** Workflow yang dibangun di atas model-model itu tidak akan bisa diulang setelah tanggal tersebut. Fokus ke **Omni 1.2 Flash** dan **Veo 3.1 Lite**.
- Tidak ada toggle audio maupun kontrol kamera eksplisit di setelan generate.
- Extend video **TERVERIFIKASI TERSEDIA** di dalam Video/Scene Timeline Editor (`/edit/<id>`, timeline `00–15s`): klik `+` (`Tambahkan klip`) di ujung klip untuk memunculkan **`Perpanjang video`**. Kontrol kamera eksplisit tetap tidak tersedia di popover (lewat prompt saja).
- Generate gambar terbukti **0 kredit** di seluruh uji EXP-001, EXP-001B, dan EXP-002 (termasuk saat melampirkan 1–3 referensi gambar sekaligus). Uji attachment mendukung **minimal 5 referensi sekaligus** di `Mode: Gambar` tanpa batas terlihat; batas harian tersembunyi belum diketahui.
- **Carryover furnitur dari referensi (`STY-004`, temuan EXP-002):** Saat `STY-004` (kamar + meja belajar) dilampirkan sebagai referensi karakter, model ikut membawa meja/kursi/jendela dari `STY-004` ke latar belakang karakter jika prompt hanya bilang `"standing against a plain wall"`. Solusi terverifikasi: tambahkan instruksi eksplisit `"completely empty background with NO desk, NO chair, and NO window furniture behind him"`, atau ganti latarnya ke tempat baru (mis. teras).
- **Fitur `Karakter` (`/character`, inspeksi EXP-002):** `Tambahkan dari project` membuka modal picker standar untuk memilih gambar project/upload sebagai input, bukan galeri karakter siap pakai tanpa generasi; pembuatan via `Mode: Gambar` + koleksi `02 Characters` jauh lebih fleksibel untuk aturan faceless 180°.
- **Quirk 3-panel film strip (terverifikasi di EXP-001 & teratasi di EXP-001B):** frasa `"film still, 35mm film look"` pada rasio `9:16` membuat 1 dari 2 output (`x2`) menjadi kolase 3 panel vertikal. Solusi terverifikasi: hindari `"film still"`, gunakan `"Single continuous full-bleed vertical 9:16 artwork ... no split screen, no panels, no film strip, no borders"`.
- **Faceless leak pada `"three-quarter rear view"` (terverifikasi full-res `768×1376`):** frasa `"three-quarter rear view"` memutar kepala ~45° sehingga hidung, alis, atau pipi terlihat (`STY-001` gagal faceless; `STY-003` masih menyisakan tepi pipi/telinga). **`"three-quarter rear view"` DILARANG** di semua prompt karakter. Ganti hanya dengan sudut aman ketat: `180° dead-center rear view`, `high rear over-the-shoulder strictly behind head`, `cropped below chin / hands`, atau `backlit silhouette`.
- **UI quirk:** tombol `Mulai pembuatan` punya nested span yang menutupi hit point standar (perlu klik koordinat); keluar dari viewer edit (`Selesai`) mengembalikan prompt bar ke mode `Agen Flow`.

## Masalah konsistensi
- **Gambar (`Mode: Gambar`, `Nano Banana 2.1`):** Konsistensi karakter tunggal (`CHR-KAKA-01` -> `CHR-KAKA-02` hanya mengubah rambut jadi ikat rendah) dan dual-karakter (`CHR-KAKA-01` + `CHR-MOE-01` + `STY-004` di `TEST-002_KakaMoe_Porch_v2`) **berhasil tanpa trait bleeding** — panjang rambut, gaya rambut, pakaian, jam tangan, dan alas kaki kedua saudara tetap terpisah rapi.
- **Video:** Belum dites (lihat EXP-004+).
