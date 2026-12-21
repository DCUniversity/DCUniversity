// Debug mode (docs/specs/site/saved-data.md, docs/specs/site/interactions.md). Saved under
// dcu.debug as "1" when on. Its only effect is to turn off the deck lock.

export const DEBUG_KEY = 'dcu.debug';

// Whether debug mode is on. Missing, unreadable or any other text means off.
export function loadDebug(storage: Pick<Storage, 'getItem'>): boolean {
  try {
    return storage.getItem(DEBUG_KEY) === '1';
  } catch {
    return false;
  }
}

// Best effort, like the progress: when the storage refuses, the choice is just not kept.
export function saveDebug(storage: Pick<Storage, 'setItem'>, on: boolean): void {
  try {
    storage.setItem(DEBUG_KEY, on ? '1' : '0');
  } catch {
    // Nothing to do.
  }
}
