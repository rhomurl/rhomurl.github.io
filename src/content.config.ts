import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { AUTHOR } from './lib/site';

// One file per post in src/content/blog/. `slug` is the last part of the post URL.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1).max(155),
      pubDate: z.coerce.date(),
      slug: z
        .string()
        .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase words joined by hyphens')
        .refine((slug) => slug !== 'tags', '"tags" is taken by the tag pages'),
      author: z.string().default(AUTHOR),
      updatedDate: z.coerce.date().optional(),
      tags: z.array(z.string().min(1)).default([]),
      // Also the share image, so PostLayout requires at least 1200x630.
      heroImage: z.object({ src: image(), alt: z.string().min(1) }).optional(),
      faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
