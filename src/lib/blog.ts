import { getCollection, type CollectionEntry } from 'astro:content';
import { TAGS } from '../content.config';

export type Post = CollectionEntry<'blog'>;
export type Tag = (typeof TAGS)[number];

export { TAGS };

/** Slug usado na URL de cada tema: /blog/tema/<slug>/ */
export const TAG_SLUGS: Record<Tag, string> = {
  Liderança: 'lideranca',
  Estratégia: 'estrategia',
  'IA na prática': 'ia-na-pratica',
  'Impressão 3D': 'impressao-3d',
};

export const tagHref = (tag: Tag) => `/blog/tema/${TAG_SLUGS[tag]}/`;
export const postHref = (post: Post) => `/blog/${post.id}/`;

/** Data civil de hoje em Brasília, usada para liberar posts na virada local. */
export function saoPauloToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function isScheduled(post: Post, now = new Date()): boolean {
  return post.data.date.toISOString().slice(0, 10) > saoPauloToday(now);
}

export function isPublished(post: Post, now = new Date()): boolean {
  return !post.data.draft && !isScheduled(post, now);
}

/** Posts publicados, do mais recente para o mais antigo. Rascunhos só aparecem em `npm run dev`. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', (post) => (import.meta.env.PROD ? isPublished(post) : true));
  // Mais recentes primeiro. Na mesma data, as partes de uma série saem na ordem (1, 2, 3...).
  return posts.sort(
    (a, b) =>
      b.data.date.valueOf() - a.data.date.valueOf() ||
      (a.data.serie ?? '').localeCompare(b.data.serie ?? '') ||
      (a.data.parte ?? 0) - (b.data.parte ?? 0),
  );
}

const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Ex.: "4 de dezembro de 2026" */
export const formatDate = (date: Date) => dateFormatter.format(date);

/** Minutos de leitura a partir do texto do post, a cerca de 200 palavras por minuto. */
export function readingTime(body: string | undefined): number {
  if (!body) return 1;
  const text = body
    .replace(/^---[\s\S]*?---/, ' ') // frontmatter
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/[^\w\s]/g, ' ')) // código conta como texto simples
    .replace(/^\s*(import|export)\s.*$/gm, ' ') // linhas de import/export do MDX
    .replace(/<[^>]+>/g, ' ') // tags HTML/JSX
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ') // imagens
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links
    .replace(/[#>*_`~|-]/g, ' ');
  const words = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return Math.max(1, Math.ceil(words / 200));
}

/** Quantos posts aparecem na grade de cada página do índice. */
export const PAGE_SIZE = 9;

/** Separa o post em destaque (o marcado com `featured`, ou o mais recente) dos demais. */
export function splitFeatured(posts: Post[]): { featured?: Post; rest: Post[] } {
  const featured = posts.find((p) => p.data.featured) ?? posts[0];
  return { featured, rest: posts.filter((p) => p !== featured) };
}

/** Número de páginas do índice (a primeira é /blog/, as outras /blog/pagina/N/). */
export const pageCount = (rest: Post[]) => Math.max(1, Math.ceil(rest.length / PAGE_SIZE));
export const pageHref = (n: number) => (n <= 1 ? '/blog/' : `/blog/pagina/${n}/`);
