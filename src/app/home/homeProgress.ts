import type { DeckEntry, Group, Level } from '../../types/content';
import { seenCount, type Progress } from '../progress/progress';

// The numbers shown on the homepage (docs/specs/design/homepage.md, Progress).

// The share of slides seen over some decks: slides seen divided by all their slides. All the slides
// of a done deck count as seen. It is rounded down, so 100 means everything was seen, never 99.5.
export function percent(decks: DeckEntry[], progress: Progress): number {
  let seen = 0;
  let total = 0;
  for (const deck of decks) {
    total += deck.slides.length;
    seen += seenCount(progress[deck.id], deck.slides.length);
  }
  return total === 0 ? 0 : Math.floor((100 * seen) / total);
}

export function groupPercent(group: Group, progress: Progress): number {
  return percent(group.decks, progress);
}

export function levelPercent(level: Level, progress: Progress): number {
  return percent(
    level.groups.flatMap((group) => group.decks),
    progress,
  );
}

// A deck is done once its last slide was reached.
export function isDone(deck: DeckEntry, progress: Progress): boolean {
  return progress[deck.id]?.done ?? false;
}

// The first deck of a group that is not done (the one the student should do next), or undefined
// when every deck is done or the group has none.
export function currentDeckIndex(group: Group, progress: Progress): number | undefined {
  const index = group.decks.findIndex((deck) => !isDone(deck, progress));
  return index < 0 ? undefined : index;
}
