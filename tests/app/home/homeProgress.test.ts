import { describe, expect, it } from 'vitest';
import {
  currentDeckIndex,
  groupPercent,
  isDone,
  isLocked,
  levelPercent,
  percent,
} from '../../../src/app/home/homeProgress';
import type { Progress } from '../../../src/app/progress/progress';
import type { DeckEntry, Group, Level } from '../../../src/types/content';

// A deck with `count` slides. Only its id and number of slides matter here.
const deck = (id: string, count: number): DeckEntry => ({
  id,
  file: id,
  title: id,
  authors: 'DCU',
  summary: ['x'],
  slides: Array.from({ length: count }, () => ({ kind: 'section' as const, title: 's' })),
});

const group = (decks: DeckEntry[]): Group => ({ folder: 'g', title: 'G', decks });
const level = (groups: Group[]): Level => ({ folder: 'l', title: 'L', groups });

const progress = (entries: Record<string, { seen: number[]; done?: boolean }>): Progress =>
  Object.fromEntries(
    Object.entries(entries).map(([id, entry]) => [
      id,
      { slide: Math.max(0, ...entry.seen), seen: entry.seen, done: entry.done ?? false },
    ]),
  );

describe('percent', () => {
  it('is the slides seen divided by all the slides of the decks', () => {
    const decks = [deck('a', 10), deck('b', 10)];

    expect(percent(decks, progress({ a: { seen: [1, 2, 3, 4, 5] } }))).toBe(25);
  });

  it('is 0 when nothing was seen, and for no decks or decks with no slides', () => {
    expect(percent([deck('a', 4)], {})).toBe(0);
    expect(percent([], {})).toBe(0);
    expect(percent([deck('a', 0)], {})).toBe(0);
  });

  it('counts every slide of a done deck as seen, even the ones skipped', () => {
    const decks = [deck('a', 10), deck('b', 10)];

    expect(percent(decks, progress({ a: { seen: [10], done: true } }))).toBe(50);
  });

  it('is 100 only when everything was seen, so 99.5 is shown as 99', () => {
    const decks = [deck('a', 200)];
    const almost = Array.from({ length: 199 }, (_, index) => index + 1);

    expect(percent(decks, progress({ a: { seen: almost } }))).toBe(99);
    expect(percent(decks, progress({ a: { seen: almost, done: true } }))).toBe(100);
  });

  it('does not count seen slides past the end of the deck (a deck that got shorter)', () => {
    expect(percent([deck('a', 4)], progress({ a: { seen: [1, 2, 9, 10] } }))).toBe(50);
  });
});

describe('groupPercent and levelPercent', () => {
  const one = group([deck('a', 10), deck('b', 10)]);
  const two = group([deck('c', 20)]);

  it('count the slides of the group', () => {
    expect(groupPercent(one, progress({ a: { seen: [1, 2, 3, 4, 5], done: false } }))).toBe(25);
  });

  it('count the slides of every group of the level together', () => {
    const state = progress({ a: { seen: [10], done: true }, c: { seen: [1, 2], done: false } });

    // seen: 10 + 2 of 40 slides
    expect(levelPercent(level([one, two]), state)).toBe(30);
  });

  it('are 100 for a group whose decks are all done', () => {
    const state = progress({ a: { seen: [1], done: true }, b: { seen: [1], done: true } });

    expect(groupPercent(one, state)).toBe(100);
  });
});

describe('isDone', () => {
  it('is true once the deck was finished, and false otherwise', () => {
    const state = progress({ a: { seen: [1], done: true }, b: { seen: [1] } });

    expect(isDone(deck('a', 3), state)).toBe(true);
    expect(isDone(deck('b', 3), state)).toBe(false);
    expect(isDone(deck('c', 3), state)).toBe(false);
  });
});

describe('currentDeckIndex', () => {
  const decks = [deck('a', 3), deck('b', 3), deck('c', 3)];

  it('is the first deck when nothing is done', () => {
    expect(currentDeckIndex(group(decks), {})).toBe(0);
  });

  it('is the first deck not done, even if a later one is done', () => {
    const state = progress({ a: { seen: [3], done: true }, c: { seen: [3], done: true } });

    expect(currentDeckIndex(group(decks), state)).toBe(1);
  });

  it('is undefined when every deck is done, and for a group with no decks', () => {
    const state = progress({
      a: { seen: [3], done: true },
      b: { seen: [3], done: true },
      c: { seen: [3], done: true },
    });

    expect(currentDeckIndex(group(decks), state)).toBeUndefined();
    expect(currentDeckIndex(group([]), {})).toBeUndefined();
  });
});

describe('isLocked', () => {
  const decks = [deck('a', 3), deck('b', 3), deck('c', 3)];

  it('never locks the first deck of a group', () => {
    expect(isLocked(group(decks), 0, {}, false)).toBe(false);
  });

  it('locks a deck while the deck before it is not done', () => {
    const state = progress({ a: { seen: [1, 2], done: false } });

    expect(isLocked(group(decks), 1, state, false)).toBe(true);
    expect(isLocked(group(decks), 1, {}, false)).toBe(true);
  });

  it('opens a deck when the deck before it is done', () => {
    const state = progress({ a: { seen: [3], done: true } });

    expect(isLocked(group(decks), 1, state, false)).toBe(false);
  });

  it('looks only at the deck right before, not at all the earlier ones', () => {
    const state = progress({ a: { seen: [3], done: true } });

    expect(isLocked(group(decks), 2, state, false)).toBe(true);
    expect(isLocked(group(decks), 2, progress({ b: { seen: [3], done: true } }), false)).toBe(false);
  });

  it('locks nothing in debug mode', () => {
    expect(isLocked(group(decks), 1, {}, true)).toBe(false);
    expect(isLocked(group(decks), 2, {}, true)).toBe(false);
  });
});
