// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import searchIndex from './src/integrations/search-index.mjs';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE || 'https://bilgiguvenligi.org',
  devToolbar: {
    enabled: false,
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light-high-contrast',
        dark: 'github-dark-high-contrast',
      },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [mdx(), sitemap(), searchIndex()]
});
