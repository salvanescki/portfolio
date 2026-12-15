import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { expect, test } from './fixtures';

const INDEXED_ROUTES = [
  '/es/',
  '/en/',
  '/es/projects/',
  '/en/projects/',
  '/es/projects/football-token-marketplace/',
  '/en/projects/football-token-marketplace/',
  '/es/projects/blockrent/',
  '/en/projects/blockrent/',
  '/es/projects/similar-game/',
  '/en/projects/similar-game/',
  '/es/projects/knn-mnist/',
  '/en/projects/knn-mnist/',
  '/es/projects/palabras-encadenadas/',
  '/en/projects/palabras-encadenadas/',
  '/es/projects/extraescolar/',
  '/en/projects/extraescolar/',
  '/es/projects/mythos-tcg/',
  '/en/projects/mythos-tcg/',
  '/es/projects/stranded-sun/',
  '/en/projects/stranded-sun/',
  '/es/projects/time-climber/',
  '/en/projects/time-climber/',
  '/es/projects/we-dont-lie-corp/',
  '/en/projects/we-dont-lie-corp/',
] as const;

test.describe('SEO metadata, sitemap, robots.txt, and asset/JS efficiency', () => {
  test('emits unique localized title, description, canonical, bidirectional hreflang, and Open Graph tags on every indexed route', async ({
    page,
  }) => {
    const seenTitles = new Set<string>();
    const seenDescriptions = new Set<string>();

    for (const route of INDEXED_ROUTES) {
      await page.goto(route);
      const locale = route.startsWith('/en/') ? 'en' : 'es';

      const title = await page.title();
      expect(title.trim().length).toBeGreaterThan(0);
      expect(
        seenTitles.has(title),
        `Duplicate title "${title}" on ${route}`,
      ).toBe(false);
      seenTitles.add(title);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(description?.trim().length ?? 0).toBeGreaterThan(0);
      expect(
        seenDescriptions.has(description!),
        `Duplicate description on ${route}`,
      ).toBe(false);
      seenDescriptions.add(description!);

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute('href');
      expect(canonical).not.toBeNull();
      expect(new URL(canonical!).pathname).toBe(route);

      const hreflangEs = await page
        .locator('link[rel="alternate"][hreflang="es"]')
        .getAttribute('href');
      const hreflangEn = await page
        .locator('link[rel="alternate"][hreflang="en"]')
        .getAttribute('href');
      const hreflangDefault = await page
        .locator('link[rel="alternate"][hreflang="x-default"]')
        .getAttribute('href');

      expect(hreflangEs).not.toBeNull();
      expect(hreflangEn).not.toBeNull();
      expect(hreflangDefault).toBe(hreflangEs);

      const expectedEsPath = route.replace(/^\/(es|en)\//, '/es/');
      const expectedEnPath = route.replace(/^\/(es|en)\//, '/en/');
      expect(new URL(hreflangEs!).pathname).toBe(expectedEsPath);
      expect(new URL(hreflangEn!).pathname).toBe(expectedEnPath);

      const expectedOgType = route.includes('/projects/') && !route.endsWith('/projects/')
        ? 'article'
        : 'website';
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
        'content',
        expectedOgType,
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        'content',
        title,
      );
      await expect(
        page.locator('meta[property="og:description"]'),
      ).toHaveAttribute('content', description!);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        canonical!,
      );
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
        'content',
        locale === 'es' ? 'es_ES' : 'en_US',
      );
      await expect(
        page.locator('meta[property="og:locale:alternate"]'),
      ).toHaveAttribute('content', locale === 'es' ? 'en_US' : 'es_ES');
    }
  });

  test('emits noindex and omits canonical/hreflang on dist/index.html and dist/404.html', () => {
    const distDir = join(process.cwd(), 'dist');

    for (const file of ['index.html', '404.html']) {
      const html = readFileSync(join(distDir, file), 'utf8');
      expect(html).toContain('name="robots" content="noindex, nofollow"');
      expect(html).not.toMatch(/rel="canonical"/i);
      expect(html).not.toMatch(/hreflang=/i);
    }
  });

  test('serves valid robots.txt and sitemap covering all 24 published routes and 0 excluded routes', async ({
    request,
  }) => {
    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain('User-agent: *');
    expect(robotsText).toContain('Allow: /');
    expect(robotsText).toMatch(/Sitemap:\s+https?:\/\/.+\/sitemap-index\.xml/);

    const indexRes = await request.get('/sitemap-index.xml');
    expect(indexRes.status()).toBe(200);
    const indexXml = await indexRes.text();
    expect(indexXml).toContain('sitemap-0.xml');

    const sitemapRes = await request.get('/sitemap-0.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapXml = await sitemapRes.text();

    const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => new URL(match[1]!).pathname,
    );

    expect(locMatches.sort()).toEqual([...INDEXED_ROUTES].sort());
    expect(sitemapXml).not.toMatch(/isaac|wollok|404/i);
  });

  test('makes zero external runtime API requests and stays within minimal client JS budget', async ({
    page,
  }) => {
    const externalRequests: string[] = [];

    page.on('request', (req) => {
      const url = new URL(req.url());
      if (url.hostname !== '127.0.0.1' && url.hostname !== 'localhost') {
        externalRequests.push(req.url());
      }
    });

    await page.goto('/es/');
    await page.goto('/es/projects/');
    await page.goto('/es/projects/football-token-marketplace/');
    expect(externalRequests).toEqual([]);

    // Any rendered <img> elements must carry explicit width and height attributes
    const imgsMissingDimensions = await page.locator('img').evaluateAll((imgs) =>
      imgs
        .filter((img) => !img.getAttribute('width') || !img.getAttribute('height'))
        .map((img) => img.getAttribute('src')),
    );
    expect(imgsMissingDimensions).toEqual([]);

    // Client JS budget check on built dist/_astro/*.js
    const astroDir = join(process.cwd(), 'dist/_astro');
    const jsFiles = readdirSync(astroDir).filter((file) => file.endsWith('.js'));
    let totalRawBytes = 0;
    let totalGzipBytes = 0;

    for (const file of jsFiles) {
      const buf = readFileSync(join(astroDir, file));
      totalRawBytes += buf.byteLength;
      totalGzipBytes += gzipSync(buf).byteLength;
    }

    expect(totalRawBytes).toBeLessThan(2048);
    expect(totalGzipBytes).toBeLessThan(1024);
  });
});
