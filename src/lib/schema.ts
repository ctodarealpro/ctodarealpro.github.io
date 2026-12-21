/**
 * Peças de dados estruturados (schema.org) usadas em várias páginas.
 * Os @id ligam as páginas entre si: o Google entende que o autor do blog, o apresentador
 * do podcast e a pessoa da home são a mesma.
 */
import { SITE } from './site';

export const PERSON_ID = `${SITE.url}/#marco`;
export const WEBSITE_ID = `${SITE.url}/#site`;
export const BLOG_ID = `${SITE.url}/blog/#blog`;
export const PODCAST_ID = `${SITE.url}/podcast/#podcast`;

/** Referência curta à pessoa, para usar dentro de um @graph que já tem o personNode. */
export const personRef = { '@id': PERSON_ID };

/** Autor completo, para páginas que não trazem o personNode (o Google não segue @id entre páginas). */
export const authorNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.author,
  url: SITE.url,
  sameAs: [SITE.linkedin, SITE.youtube, SITE.instagram],
};

export function personNode(photoUrl: string) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.author,
    jobTitle: 'CTO',
    url: SITE.url,
    email: `mailto:${SITE.email}`,
    telephone: '+5549999573676',
    image: photoUrl,
    description: SITE.description,
    sameAs: [SITE.linkedin, SITE.youtube, SITE.instagram],
    knowsAbout: ['Estratégia de tecnologia', 'Liderança técnica', 'IA generativa', 'Produtos digitais', 'Startups', 'Manufatura aditiva'],
  };
}

export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE.url}/`,
  name: SITE.name,
  description: SITE.description,
  inLanguage: 'pt-BR',
  publisher: authorNode,
};

/** Trilha de navegação. Cada item: [nome, endereço absoluto]. */
export function breadcrumb(items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
  };
}
