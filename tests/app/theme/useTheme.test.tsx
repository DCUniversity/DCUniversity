import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { THEME_KEY } from '../../../src/app/theme/theme';
import { initialTheme, useTheme } from '../../../src/app/theme/useTheme';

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

describe('initialTheme', () => {
  it('prefers the saved choice, then the computer, then light', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    expect(initialTheme(fakeStorage('light'))).toBe('light');
    expect(initialTheme(fakeStorage())).toBe('dark');

    vi.stubGlobal('matchMedia', undefined);
    expect(initialTheme(fakeStorage())).toBe('light');
  });

  it('works with no storage at all', () => {
    vi.stubGlobal('matchMedia', undefined);

    expect(initialTheme(null)).toBe('light');
  });
});

describe('useTheme', () => {
  it('starts with the chosen theme and puts it on the page', () => {
    const { result } = renderHook(() => useTheme(fakeStorage('dark')));

    expect(result.current[0]).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('flips the theme, saves it and updates the page', () => {
    const storage = fakeStorage('light');
    const { result } = renderHook(() => useTheme(storage));

    act(() => result.current[1]());

    expect(result.current[0]).toBe('dark');
    expect(storage.getItem(THEME_KEY)).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    act(() => result.current[1]());

    expect(result.current[0]).toBe('light');
    expect(storage.getItem(THEME_KEY)).toBe('light');
  });

  it('still flips when there is no storage', () => {
    vi.stubGlobal('matchMedia', undefined);
    const { result } = renderHook(() => useTheme(null));

    act(() => result.current[1]());

    expect(result.current[0]).toBe('dark');
  });
});
