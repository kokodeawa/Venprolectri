import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Al dejar base vacía, Vite genera rutas relativas que funcionan en cualquier subcarpeta de GitHub Pages.
  base: '',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
});