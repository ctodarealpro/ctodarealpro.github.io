/**
 * /llms.txt: resumo do site em Markdown para ferramentas de IA (formato proposto em llmstxt.org).
 * Gerado no build a partir dos serviços, dos posts publicados e dos episódios.
 */
import type { APIRoute } from 'astro';
import { getPosts, postHref } from '../lib/blog';
import { getEpisodes, episodeHref } from '../lib/episodes';
import { services, aiItems } from '../lib/offer';
import { SITE } from '../lib/site';

const abs = (path: string) => new URL(path, SITE.url).href;

export const GET: APIRoute = async () => {
  const [posts, episodes] = await Promise.all([getPosts(), getEpisodes()]);

  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `Site de ${SITE.author}. ${SITE.bio} Os artigos falam de liderança técnica, estratégia de tecnologia e uso de IA nas empresas, sempre com dados e fontes.`,
    '',
    `Contato: ${SITE.email} · ${abs('/#contato')}`,
    '',
    '## Serviços',
    '',
    ...[...services, ...aiItems].map((s) => `- [${s.title}](${abs('/#servicos')}): ${s.text}`),
    '',
    '## Artigos',
    '',
    ...posts.map((p) => `- [${p.data.title}](${abs(postHref(p))}): ${p.data.description}`),
    '',
    '## Podcast A Real Missão do CTO',
    '',
    ...episodes.map((e) => `- [${e.data.title}](${abs(episodeHref(e))})${e.data.summary ? `: ${e.data.summary}` : ''}`),
    '',
    '## Opcional',
    '',
    `- [Base de conhecimento em JSON](${abs('/conhecimento.json')}): texto dos artigos e episódios, serviços e dados do autor.`,
    `- [Texto completo dos artigos](${abs('/llms-full.txt')}): corpo em Markdown e FAQ de cada post publicado.`,
    `- [RSS do blog](${abs('/rss.xml')})`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
