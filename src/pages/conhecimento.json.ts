/**
 * Base de conhecimento do assistente "Pergunte ao CTO".
 * Gerada no build a partir dos posts publicados, dos episódios e dos serviços.
 * O workflow do n8n baixa este arquivo e responde só com o que está aqui.
 * Só entra conteúdo que já é público no site.
 */
import type { APIRoute } from 'astro';
import { getPosts, postHref } from '../lib/blog';
import { getEpisodes, episodeHref } from '../lib/episodes';
import { services, aiItems } from '../lib/offer';
import { SITE } from '../lib/site';

/** Limite por item, para a base continuar pequena e barata de mandar ao modelo. */
const MAX_CHARS = 6000;

/** Markdown ou MDX para texto corrido: tira imports, componentes, código e marcação. */
function plain(source = ''): string {
  return source
    .replace(/^\s*(import|export)\s.*$/gm, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>#]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_CHARS);
}

const abs = (path: string) => new URL(path, SITE.url).href;

export const GET: APIRoute = async () => {
  const [posts, episodes] = await Promise.all([getPosts(), getEpisodes()]);

  const body = {
    autor: { nome: SITE.author, site: SITE.url, email: SITE.email, bio: SITE.bio, resumo: SITE.description },
    servicos: [...services, ...aiItems].map(({ title, text }) => ({ titulo: title, texto: text })),
    fontes: [
      ...posts.map((post) => ({
        tipo: 'artigo',
        titulo: post.data.title,
        url: abs(postHref(post)),
        tema: post.data.tag,
        resumo: post.data.description,
        texto: plain(post.body),
      })),
      ...episodes.map((ep) => ({
        tipo: 'episodio',
        titulo: ep.data.title,
        url: abs(episodeHref(ep)),
        convidado: `${ep.data.guest}, ${ep.data.role}`,
        resumo: ep.data.summary ?? '',
        capitulos: ep.data.chapters.map((c) => c.title),
        texto: plain(ep.body),
      })),
    ],
  };

  return new Response(JSON.stringify(body), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
