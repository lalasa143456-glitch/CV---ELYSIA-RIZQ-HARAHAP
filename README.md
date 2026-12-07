# Website CV Pribadi — Elysia Rizq Harahp

Website CV pribadi satu halaman berbasis React dan Vite dengan desain minimalis, mendukung mode terang/gelap otomatis (`prefers-color-scheme`), serta data terpusat agar mudah diperbarui.

## Cara Menjalankan

1. Pasang dependensi:

```bash
npm install
```

2. Jalankan server pengembangan:

```bash
npm run dev
```

Buka URL lokal yang tampil di terminal (umumnya `http://localhost:5173`).

## Cara Build Produksi

```bash
npm run build
```

Hasil build akan tersimpan di folder `dist/`. Untuk meninjau hasil build secara lokal:

```bash
npm run preview
```

## Mengubah Data CV

- **Data pribadi, pendidikan, pelatihan, keahlian, dan tautan GitHub**: edit file `src/data/cv.js`.
  - Isi `githubUrl` untuk mengaktifkan tombol dan kartu GitHub secara otomatis.
  - Ubah `campusInfo.institution` dan `campusInfo.major` untuk mengganti placeholder **Perguruan Tinggi**.
- **Foto profil**: letakkan file gambar bernama `profile.jpg` di folder `src/assets/` (`src/assets/profile.jpg`). Selama file belum tersedia, avatar akan menampilkan inisial **ER**.
