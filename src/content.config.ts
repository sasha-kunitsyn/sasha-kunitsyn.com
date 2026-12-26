import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tags = z.array(z.string().min(1)).default([]);
const slugs = z.array(z.string().min(1)).default([]);
const draft = z.boolean().default(false);

const diary = defineCollection({
  loader: glob({ base: './src/content/diary', pattern: '{en,uk}/*.md' }),
  schema: z.object({
    number: z.number().int().positive(),
    title: z.string().min(1),
    description: z.string().min(1),
    published: z.iso.date(),
    updated: z.iso.date().optional(),
    modified: z.iso.date().optional(),
    draft,
    tags,
    problem: z.string().optional(),
    changed: z.string().optional(),
    how: z.string().optional(),
    stumbled: z.string().optional(),
    relatedProjects: slugs,
    relatedGoals: slugs,
    relatedCases: slugs,
  }),
});

const cases = defineCollection({
  loader: glob({ base: './src/content/cases', pattern: '{en,uk}/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    published: z.iso.date(),
    draft,
    featured: z.boolean().default(false),
    tags,
    pain: z.string().min(1),
    outcome: z.string().min(1),
    relatedProjects: slugs,
    relatedGoals: slugs,
    relatedDiary: slugs,
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '{en,uk}/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    published: z.iso.date(),
    draft,
    featured: z.boolean().default(false),
    tags,
    status: z.enum(['idea', 'testing', 'running', 'archived', 'hypothesis', 'experiment', 'progress', 'planned']),
    question: z.string().optional(),
    order: z.number().int().positive().optional(),
    endState: z.enum(['autonomous', 'sold', 'archived']).optional(),
    toolPath: z.string().optional(),
    relatedDiary: slugs,
    relatedGoals: slugs,
    relatedCases: slugs,
  }),
});

const goals = defineCollection({
  loader: glob({ base: './src/content/goals', pattern: '{en,uk}/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    published: z.iso.date(),
    draft,
    tags,
    status: z.enum(['idea', 'active', 'paused', 'done']),
    progress: z.string().min(1),
    relatedProjects: slugs,
    relatedDiary: slugs,
    relatedCases: slugs,
  }),
});

export const collections = { diary, cases, projects, goals };
