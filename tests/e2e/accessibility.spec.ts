import { expect, test } from './fixtures';

const ALL_PUBLIC_ROUTES = [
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
];

test.describe('WCAG 2.1 AA accessibility, keyboard navigation, and reduced motion', () => {
  for (const theme of ['light', 'dark'] as const) {
    test(`passes axe-core WCAG 2.1 AA with zero critical/serious violations across all routes in ${theme} theme`, async ({
      browser,
    }) => {
      const context = await browser.newContext({ colorScheme: theme });
      const page = await context.newPage();

      for (const route of ALL_PUBLIC_ROUTES) {
        await page.goto(route);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);

        const { makeAxeBuilder } = await import('./fixtures');
        const results = await makeAxeBuilder(page).analyze();

        const severe = results.violations.filter(
          (v) => v.impact === 'critical' || v.impact === 'serious',
        );
        expect(
          severe,
          `WCAG 2.1 AA violations on ${route} (${theme}): ${JSON.stringify(severe, null, 2)}`,
        ).toEqual([]);

        // Single <h1> and sequential heading levels (no skipped levels)
        const headings = await page
          .locator('h1, h2, h3, h4, h5, h6')
          .evaluateAll((nodes) =>
            nodes.map((n) => Number(n.tagName.replace('H', ''))),
          );

        expect(
          headings.filter((level) => level === 1).length,
          `${route} must have exactly one <h1>`,
        ).toBe(1);

        for (let i = 1; i < headings.length; i++) {
          const prev = headings[i - 1]!;
          const curr = headings[i]!;
          expect(
            curr - prev,
            `Heading jump from h${prev} to h${curr} on ${route}`,
          ).toBeLessThanOrEqual(1);
        }
      }

      await context.close();
    });
  }

  test('supports keyboard-only navigation with visible focus indicators across header and main controls', async ({
    page,
  }) => {
    await page.goto('/es/');

    // First Tab lands on the skip-to-content link
    await page.keyboard.press('Tab');
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeFocused();

    // Continue tabbing through brand, nav links, language switcher, and theme toggle
    let reachedLanguageSwitcher = false;
    let reachedThemeToggle = false;

    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el) return null;
        const style = getComputedStyle(el);
        return {
          tag: el.tagName,
          hreflang: el.getAttribute('hreflang'),
          isThemeToggle: el.hasAttribute('data-theme-toggle'),
          outlineStyle: style.outlineStyle,
          outlineWidth: style.outlineWidth,
        };
      });

      expect(info).not.toBeNull();
      if (info?.hreflang === 'en') {
        reachedLanguageSwitcher = true;
      }
      if (info?.isThemeToggle) {
        reachedThemeToggle = true;
        expect(info.outlineStyle).not.toBe('none');
      }
    }

    expect(reachedLanguageSwitcher).toBe(true);
    expect(reachedThemeToggle).toBe(true);
  });

  test('disables non-essential transitions under prefers-reduced-motion: reduce', async ({
    browser,
  }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();

    await page.goto('/es/');

    const transitionFast = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue('--transition-fast')
        .trim(),
    );
    expect(['0ms', '0s']).toContain(transitionFast);

    const cardTransitionDuration = await page
      .locator('.card-surface')
      .first()
      .evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(cardTransitionDuration).toBe('0s');

    await context.close();
  });
});
