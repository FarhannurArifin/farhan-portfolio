// Konfigurasi Astro. Situs statis (HTML jadi); JavaScript hanya untuk interaksi (src/scripts/interaksi.ts).
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://farhanarifin.pages.dev',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  compressHTML: true,
  vite: {
    // Jangan sisipkan script sebagai inline: Content-Security-Policy kita hanya mengizinkan file dari domain sendiri
    build: { assetsInlineLimit: 0 },
    // Pratinjau lokal (npm run dev): /api/* (komentar, foto) diteruskan ke server Cloudflare lokal
    // (launch.json "farhan-api" = wrangler pages dev, D1 lokal). Tidak berpengaruh ke situs live.
    server: { proxy: { '/api': 'http://127.0.0.1:8792' } },
  },
});
