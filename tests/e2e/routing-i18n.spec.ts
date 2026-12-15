import { expect, test } from './fixtures';

const APPROVED_SLUGS = [
  'football-token-marketplace',
  'blockrent',
  'similar-game',
  'knn-mnist',
  'palabras-encadenadas',
  'extraescolar',
  'mythos-tcg',
  'stranded-sun',
  'time-climber',
  'we-dont-lie-corp',
] as const;

const PRIVATE_REPO_SLUGS = [
  'similar-game',
  'mythos-tcg',
  'stranded-sun',
  'time-climber',
  'we-dont-lie-corp',
] as const;

const NO_DEMO_SLUGS = [
  'blockrent',
  'knn-mnist',
  'palabras-encadenadas',
  'extraescolar',
] as const;

test.describe('Routing, bilingual switching, hierarchy, and editorial integrity', () => {
  test('redirects root / cleanly to /es/', async ({ page }) => {
    await page.goto('/');
    await page.waitForURL('**/es/');
    expect(new URL(page.url()).pathname).toBe('/es/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  });

  test('serves HTTP 200 across all 24 published localized routes', async ({
    request,
  }) => {
    const routes = [
      '/es/',
      '/en/',
      '/es/projects/',
      '/en/projects/',
      ...APPROVED_SLUGS.flatMap((slug) => [
        `/es/projects/${slug}/`,
        `/en/projects/${slug}/`,
      ]),
    ];

    for (const route of routes) {
      const response = await request.get(route);
      expect(response.status(), `Route ${route} should return 200`).toBe(200);
    }
  });

  test('places Featured Projects immediately after Hero and above About and Contact', async ({
    page,
  }) => {
    for (const locale of ['es', 'en'] as const) {
      await page.goto(`/${locale}/`);

      const heroBox = await page
        .locator('section[aria-labelledby="hero-heading"]')
        .boundingBox();
      const projectsBox = await page.locator('#projects').boundingBox();
      const aboutBox = await page.locator('#about').boundingBox();
      const contactBox = await page.locator('#contact').boundingBox();

      expect(heroBox).not.toBeNull();
      expect(projectsBox).not.toBeNull();
      expect(aboutBox).not.toBeNull();
      expect(contactBox).not.toBeNull();

      expect(projectsBox!.y).toBeGreaterThan(heroBox!.y);
      expect(aboutBox!.y).toBeGreaterThan(projectsBox!.y);
      expect(contactBox!.y).toBeGreaterThan(aboutBox!.y);

      // Featured projects showcase has greater vertical prominence than concise About section
      expect(projectsBox!.height).toBeGreaterThan(aboutBox!.height);
    }
  });

  test('preserves exact route and project slug when switching languages', async ({
    page,
  }) => {
    const pairs: Array<[string, string]> = [
      ['/es/', '/en/'],
      ['/es/projects/', '/en/projects/'],
      [
        '/es/projects/football-token-marketplace/',
        '/en/projects/football-token-marketplace/',
      ],
      ['/es/projects/similar-game/', '/en/projects/similar-game/'],
    ];

    for (const [esRoute, enRoute] of pairs) {
      await page.goto(esRoute);
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');

      await page.locator('header a[hreflang="en"]').click();
      await page.waitForURL(`**${enRoute}`);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');

      await page.locator('header a[hreflang="es"]').click();
      await page.waitForURL(`**${esRoute}`);
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    }
  });

  test('returns HTTP 404 with bilingual recovery links for unknown and excluded slugs', async ({
    page,
  }) => {
    const missingPaths = [
      '/en/projects/isaac-wollok/',
      '/es/projects/non-existent-project/',
    ];

    for (const path of missingPaths) {
      const response = await page.goto(path);
      expect(response?.status(), `${path} should return 404`).toBe(404);

      await expect(page.locator('header nav')).toHaveCount(0);
      await expect(page.locator('main a[href="/es/"]')).toBeVisible();
      await expect(page.locator('main a[href="/en/"]')).toBeVisible();
      await expect(page.locator('main a[href="/es/projects/"]')).toBeVisible();
      await expect(page.locator('main a[href="/en/projects/"]')).toBeVisible();
    }
  });

  test('enforces repository visibility and live demo policies on cards and detail pages', async ({
    page,
  }) => {
    // Catalog excludes rejected projects and enforces per-card link rules
    await page.goto('/es/projects/');
    await expect(page.locator('[data-project-card]')).toHaveCount(10);
    await expect(
      page.locator('[data-project-card="isaac-wollok"]'),
    ).toHaveCount(0);

    // Private-repository projects have zero GitHub links and keep their verified live/playable URLs
    for (const slug of PRIVATE_REPO_SLUGS) {
      const card = page.locator(`[data-project-card="${slug}"]`);
      await expect(card.locator('a[href*="github.com"]')).toHaveCount(0);
    }

    const similarCard = page.locator('[data-project-card="similar-game"]');
    await expect(
      similarCard.locator(
        'a[href="https://similar-web-app-production.up.railway.app/"]',
      ),
    ).toBeVisible();

    for (const slug of PRIVATE_REPO_SLUGS) {
      await page.goto(`/en/projects/${slug}/`);
      await expect(page.locator('main a[href*="github.com"]')).toHaveCount(0);
      await expect(
        page.locator('main a', { hasText: /Live Demo/i }),
      ).toHaveCount(1);
    }

    // Football Player Token Marketplace has public GitHub + Vercel demo + self-registration note
    await page.goto('/es/projects/football-token-marketplace/');
    await expect(
      page.locator(
        'main a[href="https://github.com/salvanescki/dapps2026GrupoQ"]',
      ),
    ).toBeVisible();
    await expect(
      page.locator('main a[href="https://dapps2026-grupo-q.vercel.app/"]'),
    ).toBeVisible();
    await expect(page.locator('main [data-demo-note]')).toContainText(
      '/register',
    );

    // Undeployed / degraded projects have public GitHub link and ZERO live demo links
    for (const slug of NO_DEMO_SLUGS) {
      await page.goto(`/en/projects/${slug}/`);
      await expect(page.locator('main a[href*="github.com"]')).toHaveCount(1);
      await expect(
        page.locator('main a', { hasText: /Live Demo/i }),
      ).toHaveCount(0);
      await expect(page.locator('main [data-demo-note]')).toHaveCount(0);
    }
  });
});
