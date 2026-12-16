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
  },
});
