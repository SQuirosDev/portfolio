import { defineCollection } from "astro:content";
import { z } from 'astro/zod'
import { glob } from "astro/loaders";

const iconNames = ["linkedin", "github", "credly", "youtube"] as const;

const profile = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/profile" }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    image: z.string(),
    about: z.object({
      title: z.string(),
      text: z.string()
    }),
    location: z.string(),
    email: z.string()
  })
});

const networks = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/networks" }),
  schema: z.object({
    id: z.enum(iconNames),
    label: z.string(),
    url: z.string(),
    handle: z.string(),
    featured: z.boolean(),
    order: z.number()
  })
});

const technologies = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/technologies" }),
  schema: z.object({
    id: z.number(),
    name: z.string(),
    category: z.string(),
    icon: z.string(),
    hello: z.string(),
    featured: z.boolean(),
    know: z.boolean()
  })
});

export const collections = {
  profile,
  networks,
  technologies
};
