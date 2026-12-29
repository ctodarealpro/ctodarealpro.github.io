/** Texto integral dos posts públicos, em Markdown para consumo por ferramentas de IA. */
import type { APIRoute } from 'astro';
import { getPosts, postHref, formatDate } from '../lib/blog';
import { SITE } from '../lib/site';

const absolute = (path: string) => new URL(path, SITE.url).href;

function markdownBody(source = ''): string {
  return source
    .replace(/^\s*(import|export)\s.*$/gm, '')
    .replace(/<Resumo\s*>/g, '')
    .replace(/<\/Resumo>/g, '')
    .trim();
}

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const sections = posts.map((post) => {
    const lines = [
      `# ${post.data.title}`,
      '',
      `- Data: ${formatDate(post.data.date)}`,
      `- URL: ${absolute(postHref(post))}`,
      '',
      markdownBody(post.body),
    ];

    if (post.data.faq?.length) {
      lines.push('', '## FAQ', '');
      for (const item of post.data.faq) {
        lines.push(`### ${item.pergunta}`, '', item.resposta, '');
      }
    }

    return lines.join('\n');
  });

  return new Response(`${sections.join('\n\n---\n\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
