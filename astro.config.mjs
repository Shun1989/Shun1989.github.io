import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://shun1989.github.io',
  base: '/',
  output: 'static',
  build: { format: 'directory' },
  truncateDoubleSlashes: true,
});
