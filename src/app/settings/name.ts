// The student's name (docs/specs/site/saved-data.md). Saved as typed, under dcu.name. Not used yet.

export const NAME_KEY = 'dcu.name';
export const NAME_MAX = 40;

// The saved name, trimmed. Missing, empty or unreadable gives ''.
export function loadName(storage: Pick<Storage, 'getItem'>): string {
  try {
    return (storage.getItem(NAME_KEY) ?? '').trim().slice(0, NAME_MAX);
  } catch {
    return '';
  }
}

// Saves what the student typed, cut to the limit. Best effort, like the progress.
export function saveName(storage: Pick<Storage, 'setItem'>, name: string): void {
  try {
    storage.setItem(NAME_KEY, name.slice(0, NAME_MAX));
  } catch {
    // The name just is not kept.
  }
}
