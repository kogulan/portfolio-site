import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Deployed to GitHub Pages at https://kogulan.github.io/portfolio-site/
export default defineConfig({
  base: '/portfolio-site/',
  plugins: [react()],
});
