import { defineConfig } from 'astro/config';

const base = process.env.BASE_PATH || '/';
const site = (process.env.SITE_ORIGIN || 'https://shun1989.github.io').replace(/\/$/, '');

export default defineConfig({
  site,
  base,
  output: 'static',
  build: { format: 'directory' },
  truncateDoubleSlashes: true,
});
