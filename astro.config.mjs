// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { ctoDaRealTheme } from './src/lib/shiki-theme.mjs';

export default defineConfig({
  site: 'https://ctodareal.pro',
  output: 'static',
  trailingSlash: 'always',
  build: {
    // Gera /blog/index.html, /podcast/index.html etc. Funciona em qualquer hospedagem estática.
    format: 'directory',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: ctoDaRealTheme,
      wrap: false,
    },
  },
});
