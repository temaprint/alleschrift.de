import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://alleschrift.de',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  image: {
    domains: ['allbestfonts.com'],
  },
});
