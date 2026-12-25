import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// =============================================================================
// Vite configuration
// =============================================================================

export default defineConfig({
  root: 'source/client',
  envDir: '../..',
  publicDir: '../../public',
  plugins: [react()],
  clearScreen: false,

  build: {
    outDir: '../../dist',
    emptyOutDir: true,
  },

  server: {
    port: 5173,
    strictPort: true,
  },
});
