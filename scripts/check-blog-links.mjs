import { readdir, readFile } from 'node:fs/promises';
import { basename } from 'node:path';

const contentDir = new URL('../src/content/blog/', import.meta.url);
const files = (await readdir(contentDir, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && /\.(md|mdx)$/.test(entry.name))
  .map((entry) => entry.name);

const posts = new Map();
for (const file of files) {
  const source = await readFile(new URL(file, contentDir), 'utf8');
  const frontmatter = source.match(/^---\s*\n([\s\S]*?)\n---/);
  if (!frontmatter) continue;

  const date = frontmatter[1].match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m)?.[1];
  const draft = frontmatter[1].match(/^draft:\s*(true|false)\s*$/m)?.[1];
  if (!date || !draft) continue;

  posts.set(basename(file).replace(/\.(md|mdx)$/, ''), { date, draft: draft === 'true', file, source });
}

const errors = [];
for (const post of posts.values()) {
  if (post.draft) continue;
  for (const [, pathname] of post.source.matchAll(/\]\((\/blog\/[^)#?\s]+)(?:#[^)]*)?\)/g)) {
    const route = pathname.replace(/^\/blog\//, '').replace(/\/$/, '');
    if (!route || route.startsWith('tema/') || route.startsWith('pagina/')) continue;

    const target = posts.get(route);
    if (!target) {
      errors.push(`${post.file}: ${pathname} has no matching blog post`);
    } else if (target.draft || target.date > post.date) {
      errors.push(`${post.file}: ${pathname} is not published by ${post.date}`);
    }
  }
}

if (errors.length) {
  console.error('Blog links point to missing, draft, or later posts:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('Blog post links resolve to posts published by the source post date.');
}
