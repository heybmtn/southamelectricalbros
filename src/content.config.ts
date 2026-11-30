import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),                       // card + breadcrumb title
      h1: z.string(),                          // may contain <em>
      seoTitle: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.string(),
      eyebrow: z.string(),
      lede: z.string(),
      quickAnswer: z.string(),                 // HTML
      image: image(),
      imageAlt: z.string(),
      cardText: z.string(),
      trust: z.array(z.string()).default(['NICEIC Approved', '17+ Years Experience', 'Family-run in Carterton', 'Fully Insured']),
      services: z.array(z.string()).default([]),  // related service slugs
      areas: z.array(z.string()).default([]),     // related area slugs
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      sources: z.array(z.string()).default([]),
      primaryCta: z.string().default('Get a Free Quote'),
      sidebarTitle: z.string().default('Free, no-obligation quote'),
      sidebarText: z.string().default('Family-run, NICEIC-approved electricians based in Carterton. Fixed prices and tidy work.'),
      finalHeading: z.string(),                // HTML
      finalText: z.string(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
