import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-vendor': ['react-bootstrap', 'lucide-react'],
          'supabase-vendor': ['@supabase/supabase-js'],
          // ✅ Split PDF into smaller chunks
          'pdf-renderer': ['@react-pdf/renderer'],
          'pdf-fonts': ['@react-pdf/font'],
          'pdf-layout': ['@react-pdf/layout'],
        },
        // Optional: Increase warning limit to 2000 KB
        chunkSizeWarningLimit: 2000,
      }
    },
  },
});