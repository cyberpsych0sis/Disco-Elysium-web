import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    caseCode: z.string(),
    title: z.string(),
    district: z.string(),
    status: z.enum(['OPEN', 'ACTIVE', 'CLASSIFIED', 'RESOLVED']),
    leadOfficer: z.string(),
    summary: z.string(),
    characterIds: z.array(z.string()),
    skillIds: z.array(z.string()),
    thoughtIds: z.array(z.string()),
    date: z.string(),
  }),
});

export const collections = { cases };
