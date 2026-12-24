import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.string() });

// One project = one folder. A project with text below its fields gets its own page; without text it is only listed.
const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '*/index.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      line: z.string(), // one sentence, shown in lists and under the title
      year: z.number(),
      org: z.string().optional(),
      tier: z.enum(['lead', 'standard']), // lead: large with a photo. standard: a short entry
      order: z.number(),
      status: z.enum(['in-progress', 'complete']).default('complete'),
      draft: z.boolean().default(false),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      bg: z.string().default('#20382b'),
      fg: z.string().default('#eef1e8'),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      links: z.array(link).default([]),
    }).refine((d) => d.tier !== 'lead' || (d.cover && d.coverAlt), 'A lead project needs a cover and a coverAlt'),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '*/index.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    elsewhere: z.string().optional(), // address of an article that has not moved here yet
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, writing };
