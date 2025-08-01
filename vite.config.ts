import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    outDir: 'dist',
  },
  server: {
    port: 5173,
  },
  base: './', // هذا يضمن أن الموقع سيعمل بشكل صحيح على GitHub Pages أو أي استضافة أخرى
});
