import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: { allowedHosts: ['terminal.local'] },
  optimizeDeps: { entries: ['index.html'] },
  build: { cssCodeSplit: false, assetsInlineLimit: 0 },
});
