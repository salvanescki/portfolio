import type { ImageMetadata } from 'astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it, vi } from 'vitest';
import ProjectCard from '../../src/components/ProjectCard.astro';
import ProjectLinks from '../../src/components/ProjectLinks.astro';
import ProjectScreenshots from '../../src/components/ProjectScreenshots.astro';
import CatalogPage from '../../src/pages/[lang]/projects/index.astro';
import * as projectsUtils from '../../src/utils/projects';
import type { ProjectEntry } from '../../src/utils/projects';

const fixtureImage: ImageMetadata = {
  src: '/fixtures/sample.png',
  width: 1200,
  height: 675,
  format: 'png',
};

function createFixtureProject(
  overrides: Partial<ProjectEntry['data']> = {},
): ProjectEntry {
  return {
    id: 'fixture-project',
    collection: 'projects',
    data: {
      published: true,
      featured: true,
      order: 1,
      name: { es: 'Proyecto Fixture', en: 'Fixture Project' },
      shortDescription: { es: 'Resumen de prueba', en: 'Fixture summary' },
      description: { es: 'Descripción completa', en: 'Full description' },
      problem: { es: 'Problema resuelto', en: 'Solved problem' },
      technologies: ['TypeScript', 'Astro'],
      features: { es: ['Característica A'], en: ['Feature A'] },
      architecture: { es: 'Arquitectura', en: 'Architecture' },
      technicalDecisions: { es: ['Decisión 1'], en: ['Decision 1'] },
      repositoryVisibility: 'public',
      githubUrl: 'https://github.com/salvanescki/example-repo',
      ...overrides,
    },
  } as ProjectEntry;
}

describe('Astro Container component rendering & optional-field omissions', () => {
  it('omits GitHub link cleanly for private projects while rendering verified live demo and demoNote', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProjectLinks, {
      props: {
        locale: 'en',
        repositoryVisibility: 'private',
        productionUrl: 'https://similar-web-app-production.up.railway.app/',
        demoNote: {
          es: 'Puede demorar unos segundos.',
          en: 'May take a few seconds to wake up.',
        },
      },
    });

    expect(html).not.toContain('github.com');
    expect(html).not.toContain('GitHub Repository');
    expect(html).toContain('https://similar-web-app-production.up.railway.app/');
    expect(html).toContain('Live Demo');
    expect(html).toContain('May take a few seconds to wake up.');
  });

  it('omits live demo link cleanly when productionUrl is absent', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProjectLinks, {
      props: {
        locale: 'es',
        repositoryVisibility: 'public',
        githubUrl: 'https://github.com/salvanescki/tpProgConcurrente',
      },
    });

    expect(html).toContain('https://github.com/salvanescki/tpProgConcurrente');
    expect(html).not.toContain('Demo en vivo');
    expect(html).not.toContain('data-demo-note');
  });

  it('renders minimalist fallback with zero <img> elements when ProjectCard lacks coverImage', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(ProjectCard, {
      props: {
        project: createFixtureProject(),
        locale: 'es',
      },
    });

    expect(html).toContain('data-cover-fallback');
    expect(html).not.toContain('<img');
  });

  it('renders nothing when ProjectScreenshots receives undefined or empty list', async () => {
    const container = await AstroContainer.create();
    const emptyHtml = await container.renderToString(ProjectScreenshots, {
      props: {
        locale: 'en',
        screenshots: [],
      },
    });
    const undefinedHtml = await container.renderToString(ProjectScreenshots, {
      props: {
        locale: 'es',
      },
    });

    expect(emptyHtml.trim()).toBe('');
    expect(undefinedHtml.trim()).toBe('');
  });

  it('renders optimized <img> with width, height, localized alt, and caption when fixture images are provided', async () => {
    const container = await AstroContainer.create();

    const cardHtml = await container.renderToString(ProjectCard, {
      props: {
        project: createFixtureProject({
          coverImage: {
            image: fixtureImage,
            alt: { es: 'Portada de prueba', en: 'Fixture cover image' },
          },
        }),
        locale: 'en',
      },
    });

    expect(cardHtml).toContain('<img');
    expect(cardHtml).toContain('alt="Fixture cover image"');
    expect(cardHtml).toMatch(/width="\d+"/);
    expect(cardHtml).toMatch(/height="\d+"/);
    expect(cardHtml).not.toContain('data-cover-fallback');

    const galleryHtml = await container.renderToString(ProjectScreenshots, {
      props: {
        locale: 'es',
        screenshots: [
          {
            image: fixtureImage,
            alt: { es: 'Captura de panel', en: 'Dashboard capture' },
            caption: { es: 'Vista principal del panel', en: 'Main dashboard view' },
          },
        ],
      },
    });

    expect(galleryHtml).toContain('<img');
    expect(galleryHtml).toContain('alt="Captura de panel"');
    expect(galleryHtml).toContain('<figcaption');
    expect(galleryHtml).toContain('Vista principal del panel');
    expect(galleryHtml).toMatch(/width="\d+"/);
    expect(galleryHtml).toMatch(/height="\d+"/);
  });

  it('renders localized empty-state notice when catalog has zero published projects', async () => {
    const spy = vi
      .spyOn(projectsUtils, 'getPublishedProjects')
      .mockResolvedValueOnce([]);

    try {
      const container = await AstroContainer.create();
      const html = await container.renderToString(CatalogPage, {
        params: { lang: 'en' },
      });

      expect(html).toContain('data-empty-catalog');
      expect(html).toContain(
        'No published projects are currently available in the catalog.',
      );
      expect(html).not.toContain('data-project-card');
    } finally {
      spy.mockRestore();
    }
  });
});
