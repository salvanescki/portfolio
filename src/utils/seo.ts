import type { Locale } from '../i18n/config';
import { getAlternateUrl } from '../i18n/utils';

export interface PageSeoMetadata {
  locale: Locale;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  ogLocale: 'es_ES' | 'en_US';
  ogAlternateLocale: 'es_ES' | 'en_US';
  canonicalPath?: string;
  canonicalUrl?: string;
  alternates?: {
    es: string;
    en: string;
    xDefault: string;
  };
  ogImage?: {
    url: string;
    alt: string;
  };
  noindex?: boolean;
}

export interface BuildPageSeoInput {
  locale: Locale;
  title: string;
  description: string;
  pathname: string;
  site: URL | string;
  ogType?: 'website' | 'article';
  ogImage?: {
    url: string;
    alt: string;
  };
  noindex?: boolean;
  alternatePaths?: {
    es: string;
    en: string;
  };
}

function normalizePathname(pathname: string): string {
  const withoutHash = pathname.split('#')[0] ?? '/';
  const collapsed = withoutHash.replace(/\/{2,}/g, '/');
  const withLeading = collapsed.startsWith('/') ? collapsed : `/${collapsed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function toAbsoluteUrl(pathname: string, site: URL | string): string {
  const base = typeof site === 'string' ? new URL(site) : site;
  return new URL(normalizePathname(pathname), base).toString();
}

export function buildPageSeo(input: BuildPageSeoInput): PageSeoMetadata {
  const {
    locale,
    title,
    description,
    pathname,
    site,
    ogType = 'website',
    ogImage,
    noindex = false,
    alternatePaths,
  } = input;

  const ogLocale: 'es_ES' | 'en_US' = locale === 'es' ? 'es_ES' : 'en_US';
  const ogAlternateLocale: 'es_ES' | 'en_US' =
    locale === 'es' ? 'en_US' : 'es_ES';

  if (noindex) {
    return {
      locale,
      title,
      description,
      ogType,
      ogLocale,
      ogAlternateLocale,
      ...(ogImage ? { ogImage } : {}),
      noindex: true,
    };
  }

  const canonicalPath = normalizePathname(pathname);
  const canonicalUrl = toAbsoluteUrl(canonicalPath, site);

  const esPath = alternatePaths?.es
    ? normalizePathname(alternatePaths.es)
    : getAlternateUrl(canonicalPath, 'es');
  const enPath = alternatePaths?.en
    ? normalizePathname(alternatePaths.en)
    : getAlternateUrl(canonicalPath, 'en');

  const esUrl = toAbsoluteUrl(esPath, site);
  const enUrl = toAbsoluteUrl(enPath, site);

  return {
    locale,
    title,
    description,
    ogType,
    ogLocale,
    ogAlternateLocale,
    canonicalPath,
    canonicalUrl,
    alternates: {
      es: esUrl,
      en: enUrl,
      xDefault: esUrl,
    },
    ...(ogImage ? { ogImage } : {}),
  };
}
