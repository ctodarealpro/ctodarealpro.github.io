import type { APIRoute } from 'astro';

/**
 * /sitemap.xml: o @astrojs/sitemap gera /sitemap-index.xml, mas muita ferramenta procura /sitemap.xml.
 * Este arquivo é só um índice que aponta para o mesmo sitemap gerado no build.
 */
export const GET: APIRoute = ({ site }) => {
  const loc = new URL('/sitemap-0.xml', site).href;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${loc}</loc></sitemap></sitemapindex>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
