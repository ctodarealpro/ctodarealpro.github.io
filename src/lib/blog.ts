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
};

export const tagHref = (tag: Tag) => `/blog/tema/${TAG_SLUGS[tag]}/`;
export const postHref = (post: Post) => `/blog/${post.id}/`;

/** Posts publicados, do mais recente para o mais antigo. Rascunhos só aparecem em `npm run dev`. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => (import.meta.env.PROD ? !data.draft : true));
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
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
