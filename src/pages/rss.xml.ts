import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHref } from '../lib/blog';
import { SITE } from '../lib/site';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'CTO da Real.PRO, blog',
    description: 'O que eu ando escrevendo sobre liderança técnica, estratégia e uso de IA nas empresas.',
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postHref(post),
      categories: [post.data.tag],
      author: `${SITE.email} (${SITE.author})`,
    })),
    customData: '<language>pt-BR</language>',
  });
}
