
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  // Required for GitHub Pages project repository
  base: '/gym/',

  resolve: {
    preserveSymlinks: true,
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          motion: ['framer-motion', 'react-router-dom'],
        },
      },
    },
  },
});
