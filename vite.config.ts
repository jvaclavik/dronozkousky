import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { serviceWorker } from './scripts/sw-plugin.ts';

export default defineConfig({
  plugins: [react(), serviceWorker()],
  base: './',
  server: { port: 5173 },
});
