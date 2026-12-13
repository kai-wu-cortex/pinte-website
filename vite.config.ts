import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { guideModules } from './prerender/guide-modules';
import { prerender } from './prerender';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), guideModules(), {
    ...prerender,
    apply: 'build' as const,
  }],
  // Every localized route reuses Vite's emitted entry, CSS and preload tags.
  base: '/',
  build: {
    manifest: true,
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          three: ['three'],
        },
      },
    },
  },
  server: {
    host: true,
    proxy: {
      '/api/notion': {
        target: 'https://api.notion.com/v1',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/notion/, ''),
      },
    },
  }
});
