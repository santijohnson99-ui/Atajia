import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    section: z.enum(['estudiantes', 'negocios', 'dia-a-dia']),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // draft: true = borrador sin revisar. NO se publica.
    draft: z.boolean().default(true),
  }),
});

export const collections = { posts };
