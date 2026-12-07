# Kreasiq Studio

Landing page & portofolio **Kreasiq Studio**, yang menawarkan jasa pembuatan website, aplikasi, desain, dan penulisan naskah akademik.

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) untuk ikon
- [sharp](https://sharp.pixelplumbing.com/) untuk membuat thumbnail WebP (dev only)

## Menjalankan Secara Lokal

Butuh **Node.js >= 20.19**.

```bash
npm install
npm run dev
```

Buka http://localhost:5173.

## Scripts

| Perintah          | Keterangan                                                    |
| ----------------- | ------------------------------------------------------------- |
| `npm run dev`     | Menjalankan dev server                                        |
| `npm run build`   | Type-check + build produksi ke folder `dist`                  |
| `npm run preview` | Preview hasil build                                           |
| `npm run lint`    | Lint dengan oxlint                                            |
| `npm run thumbs`  | Generate thumbnail WebP dari `src/assets` ke `src/assets/thumbs` |

## Menambah Gambar Portofolio

1. Simpan gambar asli di `src/assets/`.
2. Jalankan `npm run thumbs` untuk membuat versi WebP yang ringan.
3. Daftarkan item di `src/data/portfolio.ts` (pakai helper `thumb("nama-file")`).
4. **Commit juga folder `src/assets/thumbs/`**, karena thumbnail tidak dibuat ulang saat build di server.

## Struktur Folder

```
public/            # File statis (logo, favicon)
scripts/           # Script utilitas (make-thumbs)
src/
  assets/          # Gambar asli
  assets/thumbs/   # Thumbnail WebP (hasil npm run thumbs)
  components/      # Komponen React
  data/            # Data portofolio, dll
.github/workflows/ # GitHub Actions (deploy ke GitHub Pages)
```

## Upload ke GitHub

1. Buat repository baru (kosong) di https://github.com/new, misalnya `kreasiq`.
2. Jalankan di folder project:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

## Deploy

### Opsi A: Vercel (disarankan)

1. Login ke https://vercel.com dengan akun GitHub.
2. **Add New → Project →** pilih repository ini.
3. Vercel otomatis mendeteksi **Vite**:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Klik **Deploy**. Setiap `git push` ke `main` akan otomatis redeploy.

Tidak perlu set `BASE_PATH`; situs berjalan di root domain (`https://<project>.vercel.app`).

### Opsi B: GitHub Pages

Workflow sudah tersedia di `.github/workflows/deploy-pages.yml`.

1. Di repository GitHub buka **Settings → Pages**.
2. Pada **Build and deployment → Source**, pilih **GitHub Actions**.
3. Push ke branch `main` (atau jalankan workflow manual dari tab **Actions**).
4. Situs akan tersedia di `https://<username>.github.io/<nama-repo>/`.

Workflow otomatis mengatur `BASE_PATH=/<nama-repo>/` agar semua asset dimuat dari sub-path yang benar.
