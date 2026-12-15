import { describe, expect, it } from 'vitest';
import { en } from '../../src/i18n/en';
import { es } from '../../src/i18n/es';
import { getAlternateUrl, getLocalizedPath } from '../../src/i18n/utils';

function collectKeysAndValues(
  obj: Record<string, unknown>,
  prefix = '',
): Array<{ key: string; value: string }> {
  const entries: Array<{ key: string; value: string }> = [];

  for (const [k, v] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'object' && v !== null && !Array.isArray(v)) {
      entries.push(
        ...collectKeysAndValues(v as Record<string, unknown>, fullKey),
      );
    } else if (typeof v === 'string') {
      entries.push({ key: fullKey, value: v });
    }
  }

  return entries;
}

describe('bilingual UI dictionary parity', () => {
  const esEntries = collectKeysAndValues(es);
  const enEntries = collectKeysAndValues(en);

  it('has identical key trees in Spanish and English', () => {
    const esKeys = esEntries.map((entry) => entry.key).sort();
    const enKeys = enEntries.map((entry) => entry.key).sort();
    expect(esKeys).toEqual(enKeys);
  });

  it('contains zero empty or whitespace-only leaf strings', () => {
    for (const entry of [...esEntries, ...enEntries]) {
      expect(entry.value.trim().length, `Empty string at ${entry.key}`).toBeGreaterThan(0);
    }
  });
});

describe('i18n path and language-switcher utilities', () => {
  it('normalizes localized paths with trailing slashes while preserving hashes', () => {
    expect(getLocalizedPath('es')).toBe('/es/');
    expect(getLocalizedPath('en', 'projects')).toBe('/en/projects/');
    expect(getLocalizedPath('es', '/projects/blockrent')).toBe(
      '/es/projects/blockrent/',
    );
    expect(getLocalizedPath('en', '#contact')).toBe('/en/#contact');
    expect(getLocalizedPath('es', 'projects#top')).toBe('/es/projects/#top');
  });

  it('maps routes symmetrically between Spanish and English', () => {
    expect(getAlternateUrl('/es/', 'en')).toBe('/en/');
    expect(getAlternateUrl('/en/', 'es')).toBe('/es/');
    expect(getAlternateUrl('/es/projects/', 'en')).toBe('/en/projects/');
    expect(getAlternateUrl('/en/projects', 'es')).toBe('/es/projects/');
    expect(getAlternateUrl('/es/projects/blockrent/', 'en')).toBe(
      '/en/projects/blockrent/',
    );
    expect(getAlternateUrl('/en/projects/similar-game', 'es')).toBe(
      '/es/projects/similar-game/',
    );
  });

  it('falls back gracefully when target translation is unavailable', () => {
    expect(
      getAlternateUrl('/es/projects/missing-slug/', 'en', {
        targetExists: false,
      }),
    ).toBe('/en/projects/');
    expect(
      getAlternateUrl('/en/projects/missing-slug/', 'es', {
        targetExists: false,
      }),
    ).toBe('/es/projects/');
    expect(
      getAlternateUrl('/es/some-other-page/', 'en', {
        targetExists: false,
      }),
    ).toBe('/en/');
  });
});
