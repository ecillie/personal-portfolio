import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import { localFileLogging } from './dev/local-file-logging';

export default defineConfig({
  plugins: [react(), tailwindcss(), localFileLogging()],
  build: {
    rollupOptions: {
      output: {
        // Some web servers (e.g. older nginx mime.types) serve .mjs as
        // application/octet-stream, and browsers refuse to run a worker with
        // that type. Emit the pdf.js worker as .js so every server sends a
        // JavaScript MIME type.
        assetFileNames: (asset) =>
          asset.names?.some((name) => name.endsWith('.mjs'))
            ? 'assets/[name]-[hash].js'
            : 'assets/[name]-[hash][extname]',
      },
    },
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('.', import.meta.url)) },
  },
});
