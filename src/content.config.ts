import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { createProjectSchema } from './utils/schemas';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projects' }),
  schema: ({ image }) => createProjectSchema(image()),
});

export const collections = {
  projects,
};
