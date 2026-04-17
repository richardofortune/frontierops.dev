import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    author: z.string().default('FrontierOps'),
    tags: z.array(z.string()).default([])
  })
});

export const collections = {
  articles
};
