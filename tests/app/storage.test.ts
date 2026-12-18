import { afterEach, describe, expect, it, vi } from 'vitest';
import { browserStorage, noStorage } from '../../src/app/storage';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('browserStorage', () => {
  it("is the browser's localStorage", () => {
    expect(browserStorage()).toBe(window.localStorage);
  });

  it('is null when the browser blocks storage', () => {
    vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
      throw new Error('blocked');
    });

    expect(browserStorage()).toBeNull();
  });
});

describe('noStorage', () => {
  it('keeps nothing and does not fail', () => {
    noStorage.setItem('key', 'value');

    expect(noStorage.getItem('key')).toBeNull();
  });
});
