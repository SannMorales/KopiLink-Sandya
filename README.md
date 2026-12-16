# Kopi Link — Fullstack Website Portofolio Studi Kasus UI/UX (UAS)

Website portofolio studi kasus UI/UX fullstack untuk **Praktikum Proyek UAS — Perancangan UI/UX**, Program Studi Teknologi Rekayasa Perangkat Lunak (TRPL), Politeknik Negeri Madiun.

## Kesesuaian Spesifikasi
- **Struktur Konten & Alur**: Mengikuti [gonceng.vercel.app](https://gonceng.vercel.app/) dan **Panduan Tugas UAS Proyek Portofolio UI/UX** (`0. Profil Proyek`, `1. Empathize`, `2. Define`, `3. Ideate`, `4. Prototype`, `5. Test`, `6. Refleksi & Hasil Akhir`, `Creator Profile`, dan `Footer Wordmark`).
- **Layout, Tema, Warna & Tipografi**: Diambil langsung dari **Kopi Link Design System** pada Figma [PROTOTYPE](https://www.figma.com/design/2MlW6agivki54PGkBCuqyu/PROTOTYPE?node-id=0-1&t=CmBk3eAUutF64QC2-1):
  - **Tipografi**: `Poppins` (Headings & CTA) + `Inter` (Body & UI)
  - **Warna**: Primary Espresso (`#6F452B` / `#543320` / `#3A2316` / `#22130C`), Secondary Golden Caramel (`#E6A520` / `#FDE7B3`), Success Matcha (`#1B7F45` / `#DDF3E4`), Danger Berry (`#B52A1F` / `#FDE4E1`), Neutral Warm Cream (`#F8F5F2` / `#E9E4DF` / `#4A433E` / `#14110F`).
- **Fullstack Backend**: Express 5 + SQLite (`node:sqlite`) di `server/data/portfolio.db` + Upload gambar (`multer`) di `server/uploads/`.
- **Resource Manager Terintegrasi**: Klik tombol **Kelola Resource** di navbar untuk mengunggah gambar, foto profil, foto tester, menempel link Figma/FigJam embed, atau memperbarui anggota kelompok & skor SUS tanpa harus mengedit database manual.

## Menjalankan di VS Code
Buka folder `C:\Users\ASUS\kopi-link-uas-portfolio` di VS Code, lalu jalankan di terminal:

```powershell
# Mode development (Frontend Vite :5174 + Backend Express :4100)
npm.cmd run dev

# Build production & jalankan fullstack di satu port (:4100)
npm.cmd run build
npm.cmd start
```

Akses aplikasi di `http://localhost:4100` (production) atau `http://localhost:5174` (development).
