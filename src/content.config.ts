import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const TAGS = ['Liderança', 'Estratégia', 'IA na prática'] as const;

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tag: z.enum(TAGS),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      featured: z.boolean().optional(),
      draft: z.boolean().default(true),
    }),
});

const episodes = defineCollection({
  loader: glob({ base: './src/content/episodes', pattern: '**/*.md' }),
  schema: z.object({
    number: z.number().int().positive(),
    guest: z.string(),
    role: z.string(),
    youtubeUrl: z.url(),
    date: z.coerce.date().optional(),
    summary: z.string().optional(),
  }),
});

export const collections = { blog, episodes };
