// Saved progress (docs/specs/site/saved-data.md). Slide numbers start at 1; the cover is not a slide.

export interface DeckProgress {
  slide: number;
  seen: number[];
  done: boolean;
}

// Progress of every deck, by the deck's permanent id.
export type Progress = Record<string, DeckProgress>;

export const PROGRESS_KEY = 'dcu.progress';

const isSlideNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0;

function isDeckProgress(value: unknown): value is DeckProgress {
  if (typeof value !== 'object' || value === null) return false;
  const entry = value as Record<string, unknown>;
  return (
    isSlideNumber(entry.slide) &&
    Array.isArray(entry.seen) &&
    entry.seen.every(isSlideNumber) &&
    typeof entry.done === 'boolean'
  );
}

// Reads the saved progress. Missing, unreadable or wrongly shaped data gives empty progress, and a
// wrongly shaped deck entry is dropped, so a damaged save never breaks the site.
export function loadProgress(storage: Pick<Storage, 'getItem'>): Progress {
  let saved: unknown;
  try {
    saved = JSON.parse(storage.getItem(PROGRESS_KEY) ?? 'null');
  } catch {
    return {};
  }
  if (typeof saved !== 'object' || saved === null || Array.isArray(saved)) return {};
  const progress: Progress = {};
  for (const [id, entry] of Object.entries(saved)) {
    if (isDeckProgress(entry)) progress[id] = entry;
  }
  return progress;
}

// Saving is best effort: a browser that refuses (full or blocked storage) must not break the site.
export function saveProgress(storage: Pick<Storage, 'setItem'>, progress: Progress): void {
  try {
    storage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Nothing to do: the student can still read the deck, only the progress is not kept.
  }
}

// The progress after the student reaches slide `slide` of a deck with `total` slides.
// The deck becomes done when its last slide is reached, and stays done.
export function recordVisit(
  progress: Progress,
  deckId: string,
  slide: number,
  total: number,
): Progress {
  const before = progress[deckId];
  const seen = [...new Set([...(before?.seen ?? []), slide])].sort((a, b) => a - b);
  const done = (before?.done ?? false) || slide === total;
  return { ...progress, [deckId]: { slide, seen, done } };
}

// The slide a deck opens on: the last one seen, or the last slide if the deck now has fewer.
// 0 means the cover (nothing saved yet).
export function openingSlide(entry: DeckProgress | undefined, total: number): number {
  if (entry === undefined) return 0;
  return Math.min(entry.slide, total);
}

// How many slides of a deck count as seen: all of them for a done deck.
export function seenCount(entry: DeckProgress | undefined, total: number): number {
  if (entry === undefined) return 0;
  if (entry.done) return total;
  return entry.seen.filter((slide) => slide >= 1 && slide <= total).length;
}

// Erases the progress of every deck (docs/specs/site/saved-data.md). Only the progress: the theme,
// the last view and the name stay.
export function resetProgress(storage: Pick<Storage, 'setItem'>): void {
  saveProgress(storage, {});
}
