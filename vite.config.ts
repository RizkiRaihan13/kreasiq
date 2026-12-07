import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH dipakai saat deploy ke GitHub Pages (mis. "/kreasiq/").
// Untuk Vercel / lokal, biarkan kosong sehingga base = "/".
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
