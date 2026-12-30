import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist', 
    emptyOutDir: true,
    lib: {
      entry: resolve(import.meta.dirname, 'src/library/index.js'),
      name: 'AveUI',
      fileName: () => 'index.mjs',
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'framer-motion',
        'react-icons',
        'tailwindcss',
      ],
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') return 'ui.css';
          return assetInfo.name;
        },
      },
    },
  },
});