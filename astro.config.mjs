import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://4epuha.dev',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
