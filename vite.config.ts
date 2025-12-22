import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Reemplaza 'venprolectri' con el nombre exacto de tu repositorio en GitHub
export default defineConfig({
  plugins: [react()],
  base: '/venprolectri/',
});