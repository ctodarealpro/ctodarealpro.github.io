import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const TAGS = ['Liderança', 'Estratégia', 'IA na prática', 'Impressão 3D'] as const;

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
      coverCredit: z.string().optional(),
      featured: z.boolean().optional(),
      draft: z.boolean().default(true),
      faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).optional(),
      serie: z.string().optional(),
      parte: z.number().int().positive().optional(),
    }),
});

const episodes = defineCollection({
  loader: glob({ base: './src/content/episodes', pattern: '**/*.md' }),
  // O nome do arquivo vira o endereço: /podcast/<nome-do-arquivo>/
  schema: ({ image }) =>
    z.object({
      number: z.number().int().positive(),
      title: z.string(),
      guest: z.string(),
      role: z.string(),
      youtubeUrl: z.url(),
      spotifyUrl: z.url().optional(),
      cover: image().optional(),
      date: z.coerce.date().optional(),
      /** Duração em segundos */
      duration: z.number().int().positive().optional(),
      guestUrl: z.url().optional(),
      summary: z.string().optional(),
      chapters: z.array(z.object({ start: z.number().int().nonnegative(), title: z.string() })).default([]),
    }),
});

export const collections = { blog, episodes };
