import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '{en,uk}/*.md' }),
  schema: z.object({
    number: z.number().int().positive(),
    title: z.string().min(1),
    description: z.string().min(1),
    published: z.iso.date(),
    updated: z.iso.date().optional(),
    modified: z.iso.date().optional(),
  }),
});

export const collections = { notes };
