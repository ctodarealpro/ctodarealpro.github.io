import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHref } from '../lib/blog';
import { SITE } from '../lib/site';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'CTO da Real.PRO, blog',
    description: 'Notas da cadeira de CTO: liderança técnica, estratégia e IA aplicada.',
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
