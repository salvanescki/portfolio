import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { developerProfile } from '../../src/data/profile';
import {
  developerProfileSchema,
  projectBaseSchema,
  slugSchema,
} from '../../src/utils/schemas';

const validPublicProject = {
  published: true,
  featured: true,
  order: 1,
  name: { es: 'Proyecto de Prueba', en: 'Test Project' },
  shortDescription: { es: 'Resumen breve', en: 'Short summary' },
  description: { es: 'Descripción completa', en: 'Full description' },
  problem: { es: 'Problema técnico', en: 'Technical problem' },
  technologies: ['TypeScript', 'Astro'],
  features: {
    es: ['Funcionalidad verificada'],
    en: ['Verified feature'],
  },
  architecture: { es: 'Arquitectura limpia', en: 'Clean architecture' },
  technicalDecisions: {
    es: ['Decisión documentada'],
    en: ['Documented decision'],
  },
  repositoryVisibility: 'public' as const,
  githubUrl: 'https://github.com/salvanescki/example-repo',
};

describe('projectBaseSchema invariants', () => {
  it('accepts a valid public project with verified GitHub URL', () => {
    const result = projectBaseSchema.safeParse(validPublicProject);
    expect(result.success).toBe(true);
  });

  it('accepts a valid private project without githubUrl and with verified productionUrl + demoNote', () => {
    const result = projectBaseSchema.safeParse({
      ...validPublicProject,
      repositoryVisibility: 'private',
      githubUrl: undefined,
      productionUrl: 'https://example.up.railway.app/',
      demoNote: {
        es: 'Puede demorar unos segundos en iniciar.',
        en: 'May take a few seconds to wake up.',
      },
    });
    expect(result.success).toBe(true);
  });

  it('rejects a public project missing githubUrl', () => {
    const result = projectBaseSchema.safeParse({
      ...validPublicProject,
      githubUrl: undefined,
    });
    expect(result.success).toBe(false);
  });

  it('rejects a public project with non-GitHub or insecure HTTP githubUrl', () => {
    const nonGithub = projectBaseSchema.safeParse({
      ...validPublicProject,
      githubUrl: 'https://gitlab.com/user/repo',
    });
    const insecureHttp = projectBaseSchema.safeParse({
      ...validPublicProject,
      githubUrl: 'http://github.com/salvanescki/repo',
    });

    expect(nonGithub.success).toBe(false);
    expect(insecureHttp.success).toBe(false);
  });

  it('rejects a private project that includes a githubUrl', () => {
    const result = projectBaseSchema.safeParse({
      ...validPublicProject,
      repositoryVisibility: 'private',
      githubUrl: 'https://github.com/salvanescki/private-repo',
    });
    expect(result.success).toBe(false);
  });

  it('rejects demoNote when productionUrl is absent', () => {
    const result = projectBaseSchema.safeParse({
      ...validPublicProject,
      productionUrl: undefined,
      demoNote: {
        es: 'Nota de demo',
        en: 'Demo note',
      },
    });
    expect(result.success).toBe(false);
  });

  it('rejects non-HTTPS productionUrl values', () => {
    const httpUrl = projectBaseSchema.safeParse({
      ...validPublicProject,
      productionUrl: 'http://example.com/',
    });
    const jsUri = projectBaseSchema.safeParse({
      ...validPublicProject,
      productionUrl: 'javascript:alert(1)',
    });
    const relativePath = projectBaseSchema.safeParse({
      ...validPublicProject,
      productionUrl: '/relative/path',
    });

    expect(httpUrl.success).toBe(false);
    expect(jsUri.success).toBe(false);
    expect(relativePath.success).toBe(false);
  });

  it('rejects missing localized fields, empty trimmed strings, and unknown extra keys', () => {
    const missingEn = projectBaseSchema.safeParse({
      ...validPublicProject,
      name: { es: 'Solo español', en: '   ' },
    });
    const extraKey = projectBaseSchema.safeParse({
      ...validPublicProject,
      unapprovedField: 'unexpected',
    });

    expect(missingEn.success).toBe(false);
    expect(extraKey.success).toBe(false);
  });
});

describe('on-disk curated project inventory and editorial guardrails', () => {
  const projectsDir = join(process.cwd(), 'src/content/projects');
  const expectedFiles = [
    'blockrent.yaml',
    'extraescolar.yaml',
    'football-token-marketplace.yaml',
    'knn-mnist.yaml',
    'mythos-tcg.yaml',
    'palabras-encadenadas.yaml',
    'similar-game.yaml',
    'stranded-sun.yaml',
    'time-climber.yaml',
    'we-dont-lie-corp.yaml',
  ];

  it('contains strictly the 10 approved kebab-case YAML files and zero excluded projects', () => {
    const files = readdirSync(projectsDir).sort();
    expect(files).toEqual(expectedFiles);

    for (const file of files) {
      const slug = file.replace(/\.yaml$/, '');
      expect(slugSchema.safeParse(slug).success).toBe(true);
      expect(slug).not.toMatch(/isaac|wollok/i);
    }
  });

  it('keeps private-repository YAML files free of GitHub URLs and private repo names', () => {
    const privateFiles = [
      'similar-game.yaml',
      'mythos-tcg.yaml',
      'stranded-sun.yaml',
      'time-climber.yaml',
      'we-dont-lie-corp.yaml',
    ];

    for (const file of privateFiles) {
      const raw = readFileSync(join(projectsDir, file), 'utf8');
      expect(raw).not.toMatch(/github\.com/i);
      expect(raw).not.toMatch(/^\s*githubUrl\s*:/m);
    }

    const similarRaw = readFileSync(join(projectsDir, 'similar-game.yaml'), 'utf8');
    expect(similarRaw).not.toMatch(/similar-core-api|similar-web-api/i);
    expect(similarRaw).not.toMatch(/words\.txt|frequency\.csv|daily_word:|rankings:/i);

    const nonProductionLines = similarRaw
      .split('\n')
      .filter((line) => !line.trimStart().startsWith('productionUrl:'))
      .join('\n');
    expect(nonProductionLines).not.toMatch(/similar-web-app/i);
  });

  it('omits productionUrl and demoNote on undeployed or degraded projects', () => {
    const noDemoFiles = [
      'blockrent.yaml',
      'knn-mnist.yaml',
      'palabras-encadenadas.yaml',
      'extraescolar.yaml',
    ];

    for (const file of noDemoFiles) {
      const raw = readFileSync(join(projectsDir, file), 'utf8');
      expect(raw).not.toMatch(/^\s*productionUrl\s*:/m);
      expect(raw).not.toMatch(/^\s*demoNote\s*:/m);
    }
  });
});

describe('developerProfile integrity', () => {
  it('validates against developerProfileSchema', () => {
    const result = developerProfileSchema.safeParse(developerProfile);
    expect(result.success).toBe(true);
  });

  it('excludes explicitly prohibited personal/unverified claims', () => {
    const serialized = JSON.stringify(developerProfile);
    expect(serialized).not.toMatch(/\bAWS\b/i);
    expect(serialized).not.toMatch(/\bAzure\b/i);
    expect(serialized).not.toMatch(/\bUBA\b/);
    expect(serialized).not.toMatch(/Nikkocai/i);
    expect(serialized).not.toMatch(/\+?\d[\d\s-]{8,}\d/);
  });
});
