# FLOW_LIMITATIONS.md

## Pertanyaan terbuka (perlu jawaban user)

1. **Selisih kredit — TERJAWAB:** User memiliki 3 akun Flow masing-masing 1.050 kredit (total **3.150 kredit**). Akun 1 (`andri.whatsapp.001@gmail.com`) target habis maks 5 Des; Akun 2 habis 9 Des; Akun 3 aktif ~1 bulan.
2. **"Direset" ≠ "hangus"?** UI menulis *reset*, bukan *expire*. Kalau kuota memang di-reset bulanan, sisa saldo kemungkinan hilang pada tanggal reset. Akun 1 tetap dihabiskan sebelum 5 Des sesuai keputusan user.

## Batasan yang terlihat di UI

- Video hanya **16:9 dan 9:16**, resolusi maksimal yang tampil **720p** (Omni). Untuk DaVinci 1080x1920 perlu upscale.
- **Omni 1.1 Flash, Veo 3.1 Fast, dan Veo 3.1 Quality dihentikan 5 Des 2026.** Workflow yang dibangun di atas model-model itu tidak akan bisa diulang setelah tanggal tersebut. Fokus ke **Omni 1.2 Flash** dan **Veo 3.1 Lite**.
- Tidak ada toggle audio maupun kontrol kamera eksplisit di setelan generate.
- Extend video dan kontrol kamera eksplisit belum terlihat di project kosong (UNCERTAIN — akan dicek saat tes video EXP-004+).
- Generate gambar terbukti 0 kredit pada 4 run (8 gambar). Batas harian tersembunyi belum diketahui.
- **Quirk 3-panel film strip (terverifikasi di EXP-001 & teratasi di EXP-001B):** frasa `"film still, 35mm film look"` pada rasio `9:16` membuat 1 dari 2 output (`x2`) menjadi kolase 3 panel vertikal. Solusi terverifikasi: hindari `"film still"`, gunakan `"Single continuous full-bleed vertical 9:16 artwork ... no split screen, no panels, no film strip, no borders"`.
- **Faceless leak pada `"three-quarter rear view"` (terverifikasi full-res `768×1376`):** frasa `"three-quarter rear view"` memutar kepala ~45° sehingga hidung, alis, atau pipi terlihat (`STY-001` gagal faceless; `STY-003` masih menyisakan tepi pipi/telinga). **`"three-quarter rear view"` DILARANG** di semua prompt karakter. Ganti hanya dengan sudut aman ketat: `180° dead-center rear view`, `high rear over-the-shoulder strictly behind head`, `cropped below chin / hands`, atau `backlit silhouette`.
- **UI quirk:** tombol `Mulai pembuatan` punya nested span yang menutupi hit point standar (perlu klik koordinat); keluar dari viewer edit (`Selesai`) mengembalikan prompt bar ke mode `Agen Flow`.

## Masalah konsistensi
Belum dites.
