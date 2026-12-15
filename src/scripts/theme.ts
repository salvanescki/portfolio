export const THEME_STORAGE_KEY = 'theme';

export type Theme = 'light' | 'dark';

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage may be blocked in strict privacy contexts; keep in-memory DOM state.
  }
}

export function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export function getActiveTheme(): Theme {
  const current = document.documentElement.dataset.theme;
  if (isTheme(current)) {
    return current;
  }
  return readStoredTheme() ?? getSystemTheme();
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function syncToggleButtons(theme: Theme): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>(
    '[data-theme-toggle]',
  );
  const isDark = theme === 'dark';

  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', String(isDark));
    const nextLabel = isDark
      ? button.dataset.labelLight
      : button.dataset.labelDark;
    if (nextLabel) {
      button.setAttribute('aria-label', nextLabel);
      button.setAttribute('title', nextLabel);
    }
  });
}

export function initThemeToggle(): void {
  const initialTheme = getActiveTheme();
  applyTheme(initialTheme);
  syncToggleButtons(initialTheme);

  const buttons = document.querySelectorAll<HTMLButtonElement>(
    '[data-theme-toggle]',
  );

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const nextTheme: Theme = getActiveTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      writeStoredTheme(nextTheme);
      syncToggleButtons(nextTheme);
    });
  });

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (event) => {
    if (readStoredTheme() !== null) {
      return;
    }
    const nextTheme: Theme = event.matches ? 'dark' : 'light';
    applyTheme(nextTheme);
    syncToggleButtons(nextTheme);
  });
}

if (typeof document !== 'undefined') {
  initThemeToggle();
}
