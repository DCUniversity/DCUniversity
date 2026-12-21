import { describe, expect, it } from 'vitest';
import { loadName, NAME_KEY, NAME_MAX, saveName } from '../../../src/app/settings/name';

function fakeStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(NAME_KEY, initial);
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe('name', () => {
  it('is saved under dcu.name', () => {
    expect(NAME_KEY).toBe('dcu.name');
  });

  it('loads an empty name when nothing is saved', () => {
    expect(loadName(fakeStorage())).toBe('');
  });

  it('loads what was saved, trimmed', () => {
    expect(loadName(fakeStorage('  Ana  '))).toBe('Ana');
  });

  it('cuts a saved name that is too long', () => {
    expect(loadName(fakeStorage('x'.repeat(100)))).toBe('x'.repeat(NAME_MAX));
  });

  it('saves the name as given up to the limit, keeping a space typed at the end', () => {
    const storage = fakeStorage();
    saveName(storage, 'Ana ');
    expect(storage.data.get(NAME_KEY)).toBe('Ana ');
    saveName(storage, 'y'.repeat(100));
    expect(storage.data.get(NAME_KEY)).toBe('y'.repeat(NAME_MAX));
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
    expect(loadName(refusing)).toBe('');
    expect(() => saveName(refusing, 'Ana')).not.toThrow();
  });
});
