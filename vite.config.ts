import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves from https://prodigy13-shaq.github.io/SSPY-Islamic-Science/
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  base: mode === 'production' ? '/SSPY-Islamic-Science/' : '/',
}));
