import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' → funciona em qualquer subpasta do GitHub Pages (ex.: /sestrd-gexsls/v2/)
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', emptyOutDir: true },
  test: { environment: 'node', include: ['src/**/*.test.js'] }
});
