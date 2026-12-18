// Light and dark (docs/specs/site/interactions.md, Theme): the student's saved manual choice, else
// the computer's setting, else light. The theme is put on the page as data-theme, which the CSS reads.

export type Theme = 'light' | 'dark';

export const THEME_KEY = 'dcu.theme';

const isTheme = (value: unknown): value is Theme => value === 'light' || value === 'dark';

// The theme the student chose by hand, or undefined when there is none (or the save is damaged).
export function loadTheme(storage: Pick<Storage, 'getItem'>): Theme | undefined {
  try {
    const saved = storage.getItem(THEME_KEY);
    return isTheme(saved) ? saved : undefined;
  } catch {
    return undefined;
  }
}

// Saving is best effort: a browser that refuses must not break the site.
export function saveTheme(storage: Pick<Storage, 'setItem'>, theme: Theme): void {
  try {
    storage.setItem(THEME_KEY, theme);
  } catch {
    // Nothing to do: the theme still changes, it is only not kept.
  }
}

// `systemDark` is undefined when the browser cannot tell.
export function chooseTheme(saved: Theme | undefined, systemDark: boolean | undefined): Theme {
  if (saved !== undefined) return saved;
  return systemDark ? 'dark' : 'light';
}

export function otherTheme(theme: Theme): Theme {
  return theme === 'light' ? 'dark' : 'light';
}

export function systemPrefersDark(): boolean | undefined {
  if (typeof window.matchMedia !== 'function') return undefined;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function applyTheme(theme: Theme, root: HTMLElement = document.documentElement): void {
  root.setAttribute('data-theme', theme);
}
