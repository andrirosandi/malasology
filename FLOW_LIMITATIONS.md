# FLOW_LIMITATIONS.md

## Pertanyaan terbuka (perlu jawaban user)

1. **Selisih kredit.** Aimem mencatat 3.000 kredit (2.000 hangus 9 Des). Akun yang login (`andri.whatsapp.001@gmail.com`) hanya menampilkan **1.050 kredit**, "Direset pada 9 Des pukul 12.39". Kemungkinannya: akun berbeda, kredit sudah terpakai, atau angka 3.000 adalah kuota bulanan. Belum dipastikan.
2. **"Direset" ≠ "hangus"?** UI menulis *reset*, bukan *expire*. Kalau kuota memang di-reset bulanan, sisa saldo kemungkinan hilang pada 9 Des. Ini asumsi dan belum diverifikasi.

## Batasan yang terlihat di UI

- Video hanya **16:9 dan 9:16**, resolusi maksimal yang tampil **720p** (Omni). Untuk DaVinci 1080x1920 perlu upscale.
- **Omni 1.1 Flash, Veo 3.1 Fast, dan Veo 3.1 Quality dihentikan 5 Des 2026.** Workflow yang dibangun di atas model-model itu tidak akan bisa diulang setelah tanggal tersebut. Fokus ke **Omni 1.2 Flash** dan **Veo 3.1 Lite**.
- Tidak ada toggle audio maupun kontrol kamera eksplisit di setelan generate.
- Extend video dan menu per aset belum terlihat. Kemungkinan baru muncul setelah ada output (UNCERTAIN).
- Generate gambar tampil 0 kredit. Belum diketahui apakah ada batas harian tersembunyi.

## Masalah konsistensi
Belum dites.
