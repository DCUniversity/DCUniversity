// Where the site keeps its saved values. localStorage can be missing or blocked: then nothing is
// saved and the site still works.

export type Store = Pick<Storage, 'getItem' | 'setItem'>;

export function browserStorage(): Store | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export const noStorage: Store = { getItem: () => null, setItem: () => {} };
