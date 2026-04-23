import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const certificados = defineCollection({
  loader: file('src/data/certificados.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    issuer: z.string().optional(),
    year: z.union([z.string(), z.number()]).optional(),
    url: z.string().url().optional(),
    featured: z.boolean().optional(),
  }),
});

const perfil = defineCollection({
  loader: file('src/data/perfil.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    role: z.string(),
    introLabel: z.string(),
    intro: z.string(),
    aboutTitle: z.string(),
    aboutText: z.string(),
    location: z.string(),
    email: z.string(),
    phone: z.string(),
    linkedinUrl: z.string().url(),
  }),
});

const redes = defineCollection({
  loader: file('src/data/redes.json'),
  schema: z.object({
    id: z.string(),
    label: z.string(),
    url: z.string().url(),
    handle: z.string(),
    featured: z.boolean().optional(),
  }),
});

const tecnologias = defineCollection({
  loader: file('src/data/tecnologias.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    shortName: z.string(),
    category: z.string(),
    description: z.string(),
    level: z.string(),
    featured: z.boolean(),
    accentFrom: z.string(),
    accentTo: z.string(),
  }),
});

const proyectos = defineCollection({
  loader: file('src/data/proyectos.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    summary: z.string(),
    year: z.union([z.string(), z.number()]),
    status: z.string(),
    href: z.string().url().optional(),
    repo: z.string().url().optional(),
    tech: z.array(z.string()),
    featured: z.boolean(),
  }),
});

export const collections = {
  certificados,
  perfil,
  redes,
  tecnologias,
  proyectos,
};
