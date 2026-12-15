import { expect, test } from './fixtures';

const VIEWPORTS = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 800 },
] as const;

const ROUTES = [
  '/es/',
  '/en/',
  '/es/projects/',
  '/en/projects/',
  '/es/projects/football-token-marketplace/',
  '/en/projects/similar-game/',
] as const;

test.describe('Responsive layout integrity across mobile, tablet, and desktop', () => {
  for (const viewport of VIEWPORTS) {
    test(`renders without horizontal overflow or clipped controls at ${viewport.name} (${viewport.width}px)`, async ({
      browser,
    }) => {
      for (const theme of ['light', 'dark'] as const) {
        const context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          colorScheme: theme,
        });
        const page = await context.newPage();

        for (const route of ROUTES) {
          await page.goto(route);

          const overflow = await page.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          }));
          expect(
            overflow.scrollWidth,
            `Horizontal overflow on ${route} at ${viewport.width}px (${theme})`,
          ).toBeLessThanOrEqual(overflow.innerWidth);

          // Interactive header controls stay visible and inside viewport bounds
          const switcher = page.locator('header a[hreflang]');
          const themeToggle = page.locator('[data-theme-toggle]');
          await expect(switcher).toBeVisible();
          await expect(themeToggle).toBeVisible();

          const switcherBox = await switcher.boundingBox();
          const toggleBox = await themeToggle.boundingBox();
          expect(switcherBox).not.toBeNull();
          expect(toggleBox).not.toBeNull();
          expect(switcherBox!.x).toBeGreaterThanOrEqual(0);
          expect(switcherBox!.x + switcherBox!.width).toBeLessThanOrEqual(
            viewport.width + 1,
          );
          expect(toggleBox!.x).toBeGreaterThanOrEqual(0);
          expect(toggleBox!.x + toggleBox!.width).toBeLessThanOrEqual(
            viewport.width + 1,
          );
        }

        await context.close();
      }
    });
  }

  test('wraps dense technology tag lists cleanly without container overflow at 375px', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 375, height: 812 },
    });
    const page = await context.newPage();

    await page.goto('/es/projects/football-token-marketplace/');

    const tags = page.locator('.tech-tag');
    const count = await tags.count();
    expect(count).toBeGreaterThanOrEqual(10);

    for (let i = 0; i < count; i++) {
      const box = await tags.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.x + box!.width).toBeLessThanOrEqual(376);
    }

    await context.close();
  });
});
