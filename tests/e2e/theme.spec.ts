import { expect, test } from './fixtures';

test.describe('Zero-FOUC theme system, persistence, and fallbacks', () => {
  test('respects dark OS color scheme immediately on cold load without flashing light', async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme: 'dark' });
    const page = await context.newPage();

    await page.addInitScript(() => {
      const seenThemes: Array<string | undefined> = [];
      (
        window as unknown as { __seenThemes: Array<string | undefined> }
      ).__seenThemes = seenThemes;
      const observer = new MutationObserver(() => {
        if (document.documentElement) {
          seenThemes.push(document.documentElement.dataset.theme);
        }
      });
      observer.observe(document, {
        subtree: true,
        attributes: true,
        attributeFilter: ['data-theme'],
      });
    });

    await page.goto('/es/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    const seenThemes = await page.evaluate(
      () =>
        (window as unknown as { __seenThemes: Array<string | undefined> })
          .__seenThemes,
    );
    expect(seenThemes).not.toContain('light');

    const bgColor = await page.evaluate(
      () => getComputedStyle(document.documentElement).backgroundColor,
    );
    expect(bgColor).toBe('rgb(15, 20, 25)');
    await context.close();
  });

  test('respects light OS color scheme on cold load', async ({ browser }) => {
    const context = await browser.newContext({ colorScheme: 'light' });
    const page = await context.newPage();

    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    const bgColor = await page.evaluate(
      () => getComputedStyle(document.documentElement).backgroundColor,
    );
    expect(bgColor).toBe('rgb(255, 255, 255)');
    await context.close();
  });

  test('persists explicit theme selection across navigation, language switches, and reloads', async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme: 'light' });
    const page = await context.newPage();

    await page.goto('/es/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    const toggle = page.locator('[data-theme-toggle]');
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');

    // Navigate to catalog
    await page.locator('header nav a[href="/es/projects/"]').click();
    await page.waitForURL('**/es/projects/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Switch language
    await page.locator('header a[hreflang="en"]').click();
    await page.waitForURL('**/en/projects/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    // Reload page
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await context.close();
  });

  test('adapts live to OS theme changes only when no explicit override is saved', async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme: 'light' });
    const page = await context.newPage();

    await page.goto('/es/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    // Save explicit dark override; subsequent OS changes must not overwrite it
    await page.locator('[data-theme-toggle]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await context.close();
  });

  test('handles blocked localStorage cleanly without console or page errors', async ({
    browser,
  }) => {
    const context = await browser.newContext({ colorScheme: 'light' });
    const page = await context.newPage();
    const errors: string[] = [];

    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        get() {
          throw new DOMException('Blocked storage', 'SecurityError');
        },
      });
    });

    await page.goto('/es/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    await page.locator('[data-theme-toggle]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(errors).toEqual([]);

    await context.close();
  });

  test('remains readable, navigable, OS-theme-aware, and hides inert toggle when JS is disabled', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      colorScheme: 'dark',
    });
    const page = await context.newPage();

    await page.goto('/es/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('[data-theme-toggle]')).toBeHidden();

    // CSS prefers-color-scheme dark tokens apply without JS
    const bgColor = await page.evaluate(
      () => getComputedStyle(document.documentElement).backgroundColor,
    );
    expect(bgColor).toBe('rgb(15, 20, 25)');

    // Native language switcher anchor works without JS
    await page.locator('header a[hreflang="en"]').click();
    await page.waitForURL('**/en/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await context.close();
  });
});
