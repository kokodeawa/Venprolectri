import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Cambiado a './' para que funcione en cualquier subcarpeta de GitHub Pages sin configurar el nombre exacto del repo.
  base: './',
});