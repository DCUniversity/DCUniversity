import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  applyTheme,
  chooseTheme,
  loadTheme,
  otherTheme,
  saveTheme,
  systemPrefersDark,
  THEME_KEY,
} from '../../../src/app/theme/theme';

// A tiny stand-in for localStorage.
function fakeStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(THEME_KEY, initial);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
  document.documentElement.removeAttribute('data-theme');
});

describe('loadTheme', () => {
  it('is undefined when nothing was saved', () => {
    expect(loadTheme(fakeStorage())).toBeUndefined();
  });

  it('reads what saveTheme saved', () => {
    const storage = fakeStorage();

    saveTheme(storage, 'dark');
    expect(loadTheme(storage)).toBe('dark');

    saveTheme(storage, 'light');
    expect(loadTheme(storage)).toBe('light');
  });

  it('ignores anything that is not a theme name', () => {
    expect(loadTheme(fakeStorage('blue'))).toBeUndefined();
    expect(loadTheme(fakeStorage(''))).toBeUndefined();
    expect(loadTheme(fakeStorage('"dark"'))).toBeUndefined();
  });

  it('is undefined when reading throws', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      },
    };

    expect(loadTheme(blocked)).toBeUndefined();
  });
});

describe('saveTheme', () => {
  it('saves the plain theme name under its key', () => {
    const storage = fakeStorage();

    saveTheme(storage, 'dark');

    expect(storage.getItem(THEME_KEY)).toBe('dark');
  });

  it('does not throw when the browser refuses to save', () => {
    const full = {
      setItem: () => {
        throw new Error('full');
      },
    };

    expect(() => saveTheme(full, 'dark')).not.toThrow();
  });
});

describe('chooseTheme', () => {
  it('uses the saved manual choice first', () => {
    expect(chooseTheme('light', true)).toBe('light');
    expect(chooseTheme('dark', false)).toBe('dark');
  });

  it("uses the computer's setting when nothing was chosen by hand", () => {
    expect(chooseTheme(undefined, true)).toBe('dark');
    expect(chooseTheme(undefined, false)).toBe('light');
  });

  it('falls back to light when nothing is known', () => {
    expect(chooseTheme(undefined, undefined)).toBe('light');
  });
});

describe('otherTheme', () => {
  it('flips light and dark', () => {
    expect(otherTheme('light')).toBe('dark');
    expect(otherTheme('dark')).toBe('light');
  });
});

describe('systemPrefersDark', () => {
  it('is undefined where the browser cannot tell (no matchMedia)', () => {
    vi.stubGlobal('matchMedia', undefined);

    expect(systemPrefersDark()).toBeUndefined();
  });

  it('follows the dark color scheme query', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query === '(prefers-color-scheme: dark)',
    }));
    expect(systemPrefersDark()).toBe(true);

    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    expect(systemPrefersDark()).toBe(false);
  });
});

describe('applyTheme', () => {
  it('puts the theme on the page as data-theme', () => {
    applyTheme('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    applyTheme('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('can put it on another element', () => {
    const element = document.createElement('div');

    applyTheme('dark', element);

    expect(element.getAttribute('data-theme')).toBe('dark');
  });
});
