import { describe, expect, it } from 'vitest';
import { DEBUG_KEY, loadDebug, saveDebug } from '../../../src/app/settings/debug';

function fakeStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(DEBUG_KEY, initial);
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe('debug mode', () => {
  it('is saved under dcu.debug', () => {
    expect(DEBUG_KEY).toBe('dcu.debug');
  });

  it('is off when nothing is saved', () => {
    expect(loadDebug(fakeStorage())).toBe(false);
  });

  it('is on only for the saved text "1"', () => {
    expect(loadDebug(fakeStorage('1'))).toBe(true);
    expect(loadDebug(fakeStorage('0'))).toBe(false);
    expect(loadDebug(fakeStorage('true'))).toBe(false);
    expect(loadDebug(fakeStorage(''))).toBe(false);
  });

  it('saves "1" when on and "0" when off', () => {
    const storage = fakeStorage();
    saveDebug(storage, true);
    expect(storage.data.get(DEBUG_KEY)).toBe('1');
    saveDebug(storage, false);
    expect(storage.data.get(DEBUG_KEY)).toBe('0');
  });

  it('does not break when the storage refuses', () => {
    const refusing = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('full');
      },
    };
    expect(loadDebug(refusing)).toBe(false);
    expect(() => saveDebug(refusing, true)).not.toThrow();
  });
});
