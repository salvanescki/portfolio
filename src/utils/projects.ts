import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;

export async function getPublishedProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects', ({ data }) => data.published);
  return [...entries].sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection(
    'projects',
    ({ data }) => data.published && data.featured,
  );
  return [...entries].sort((a, b) => a.data.order - b.data.order);
}

export async function getProjectBySlug(
  slug: string,
): Promise<ProjectEntry | undefined> {
  const published = await getPublishedProjects();
  return published.find((entry) => entry.id === slug);
}
