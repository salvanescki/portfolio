import { DEFAULT_LOCALE, isLocale, type Locale } from './config';
import { en } from './en';
import { es } from './es';
import type { UiDictionary } from './types';

const dictionaries: Record<Locale, UiDictionary> = {
  es,
  en,
};

export function getDictionary(locale: Locale): UiDictionary {
  return dictionaries[locale];
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

function normalizeTrailingSlash(pathname: string): string {
  const collapsed = pathname.replace(/\/{2,}/g, '/');
  const withLeading = collapsed.startsWith('/') ? collapsed : `/${collapsed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function getLocalizedPath(locale: Locale, path = ''): string {
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') {
    return `/${locale}/`;
  }

  const hashIndex = trimmed.indexOf('#');
  const rawPath = hashIndex >= 0 ? trimmed.slice(0, hashIndex) : trimmed;
  const hash = hashIndex >= 0 ? trimmed.slice(hashIndex) : '';

  const strippedPath = rawPath.replace(/^\/+/, '');
  const fullPath = strippedPath
    ? normalizeTrailingSlash(`/${locale}/${strippedPath}`)
    : `/${locale}/`;

  return `${fullPath}${hash}`;
}

export function getAlternateUrl(
  currentPath: string,
  targetLocale: Locale,
  options?: { targetExists?: boolean },
): string {
  const trimmed = currentPath.trim() || `/${DEFAULT_LOCALE}/`;
  const hashIndex = trimmed.indexOf('#');
  const rawPath = hashIndex >= 0 ? trimmed.slice(0, hashIndex) : trimmed;
  const hash = hashIndex >= 0 ? trimmed.slice(hashIndex) : '';

  const normalized = normalizeTrailingSlash(rawPath);
  const segments = normalized.split('/').filter(Boolean);

  const hasLocalePrefix = segments.length > 0 && isLocale(segments[0]);
  const remainder = hasLocalePrefix ? segments.slice(1) : segments;

  const isProjectRoute = remainder[0] === 'projects';

  if (options?.targetExists === false) {
    return isProjectRoute
      ? `/${targetLocale}/projects/`
      : `/${targetLocale}/`;
  }

  const nextPath =
    remainder.length > 0
      ? normalizeTrailingSlash(`/${targetLocale}/${remainder.join('/')}`)
      : `/${targetLocale}/`;

  return `${nextPath}${hash}`;
}
