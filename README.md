# Persatu Tuban (fanmade)
Situs statis (HTML/CSS/JS), tanpa build. Deploy: push ke GitHub → import di Vercel (Framework: Other, tanpa build command).
Preview lokal: `npx serve .` (tidak bisa dibuka lewat file://, karena memakai fetch).

- Logo: taruh di `assets/logo.png`
- Berita: `data/berita.json`
- Daftar musim: `data/musim.json` (`aktif` = musim berjalan)
- Per musim: `data/musim/<2025-2026>.json`
  - `arsip`: set `true` per bagian (klasemen, jadwal, pertandingan, pemain, statistik) untuk memindahkannya ke halaman Arsip
  - Statistik pemain dihitung otomatis dari `matches` (lineup + events); `pid` harus sama dengan `id` pemain
- Sejarah/Tentang: edit langsung `sejarah.html` / `tentang.html`
