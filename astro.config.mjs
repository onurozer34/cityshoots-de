import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://cityshoots.de',
  trailingSlash: 'always',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
  compressHTML: true,
});
