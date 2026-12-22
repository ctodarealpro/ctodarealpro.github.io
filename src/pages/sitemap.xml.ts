/**
 * /sitemap.xml: o endereço que buscadores e ferramentas procuram primeiro.
 * O @astrojs/sitemap gera /sitemap-index.xml e /sitemap-0.xml a cada build; este arquivo
 * serve o mesmo índice também em /sitemap.xml, sempre atualizado com o build.
 */
import type { APIRoute } from 'astro';
import { SITE } from '../lib/site';

export const GET: APIRoute = () => {
  const loc = new URL('/sitemap-0.xml', SITE.url).href;
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    `<sitemap><loc>${loc}</loc><lastmod>${new Date().toISOString()}</lastmod></sitemap>` +
    '</sitemapindex>';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
