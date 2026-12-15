import { describe, expect, it } from 'vitest';
import { buildPageSeo } from '../../src/utils/seo';

const SITE = 'https://portfolio-example.vercel.app';

describe('buildPageSeo', () => {
  it('builds normalized canonical, bidirectional hreflang, and Open Graph metadata for indexed Spanish pages', () => {
    const seo = buildPageSeo({
      locale: 'es',
      title: 'BlockRent | Nicolás Salvanescki',
      description: 'Descripción de BlockRent',
      pathname: '/es/projects/blockrent',
      site: SITE,
      ogType: 'article',
    });

    expect(seo.canonicalPath).toBe('/es/projects/blockrent/');
    expect(seo.canonicalUrl).toBe(
      'https://portfolio-example.vercel.app/es/projects/blockrent/',
    );
    expect(seo.alternates).toEqual({
      es: 'https://portfolio-example.vercel.app/es/projects/blockrent/',
      en: 'https://portfolio-example.vercel.app/en/projects/blockrent/',
      xDefault: 'https://portfolio-example.vercel.app/es/projects/blockrent/',
    });
    expect(seo.ogType).toBe('article');
    expect(seo.ogLocale).toBe('es_ES');
    expect(seo.ogAlternateLocale).toBe('en_US');
    expect(seo.ogImage).toBeUndefined();
    expect(seo.noindex).toBeUndefined();
  });

  it('sets English og:locale while keeping x-default anchored to /es/', () => {
    const seo = buildPageSeo({
      locale: 'en',
      title: 'Projects | Nicolás Salvanescki',
      description: 'Curated project catalog',
      pathname: '/en/projects/',
      site: SITE,
      ogImage: {
        url: 'https://portfolio-example.vercel.app/og-cover.png',
        alt: 'Portfolio cover',
      },
    });

    expect(seo.ogLocale).toBe('en_US');
    expect(seo.ogAlternateLocale).toBe('es_ES');
    expect(seo.alternates?.xDefault).toBe(
      'https://portfolio-example.vercel.app/es/projects/',
    );
    expect(seo.ogImage).toEqual({
      url: 'https://portfolio-example.vercel.app/og-cover.png',
      alt: 'Portfolio cover',
    });
  });

  it('omits canonicalUrl and alternates cleanly when noindex is true', () => {
    const seo = buildPageSeo({
      locale: 'es',
      title: '404 — Página no encontrada',
      description: 'Recurso no encontrado',
      pathname: '/404.html',
      site: SITE,
      noindex: true,
    });

    expect(seo.noindex).toBe(true);
    expect(seo.canonicalPath).toBeUndefined();
    expect(seo.canonicalUrl).toBeUndefined();
    expect(seo.alternates).toBeUndefined();
  });
});
