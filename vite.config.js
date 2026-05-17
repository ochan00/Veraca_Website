import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { modelsManifestPlugin } from './vite-plugin-models-manifest.js';

export default defineConfig({
  plugins: [react(), modelsManifestPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
    watch: {
      ignored: ['!**/public/models/**'],
    },
  },
});
