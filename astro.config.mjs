// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { ctoDaRealTheme } from './src/lib/shiki-theme.mjs';
import { readdirSync, readFileSync } from 'node:fs';

/**
 * Data da última alteração de cada post e episódio (campo updated, ou date), para o <lastmod> do sitemap.
 * Lê só o cabeçalho dos arquivos, sem depender do Astro.
 */
function contentDates() {
  const dates = new Map();
  const read = (dir, prefix) => {
    for (const file of readdirSync(dir)) {
      if (!/\.mdx?$/.test(file)) continue;
      const head = readFileSync(`${dir}/${file}`, 'utf8').split('---')[1] ?? '';
      if (/^draft:\s*true/m.test(head)) continue;
      const pick = (key) => head.match(new RegExp(`^${key}:\\s*['"]?([0-9-]{10})`, 'm'))?.[1];
      const publicationDate = pick('date');
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Sao_Paulo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date());
      if (!publicationDate || publicationDate > parts) continue;
      const date = pick('updated') ?? pick('date');
      if (date) dates.set(`https://ctodareal.pro${prefix}${file.replace(/\.mdx?$/, '')}/`, date);
    }
  };
  read('./src/content/blog', '/blog/');
  read('./src/content/episodes', '/podcast/');
  return dates;
}
const lastmod = contentDates();
const newest = [...lastmod.values()].sort().at(-1);

export default defineConfig({
  site: 'https://ctodareal.pro',
  output: 'static',
  trailingSlash: 'always',
  // Endereço do site antigo (Canva). Em site estático vira uma página com meta refresh.
  redirects: {
    '/pro': '/',
  },
  build: {
    // Gera /blog/index.html, /podcast/index.html etc. Funciona em qualquer hospedagem estática.
    format: 'directory',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.endsWith('/pro/'),
      serialize(item) {
        const listing = ['/', '/blog/', '/podcast/'].includes(new URL(item.url).pathname);
        const date = lastmod.get(item.url) ?? (listing ? newest : undefined);
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: ctoDaRealTheme,
      wrap: false,
    },
  },
});
