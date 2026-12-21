import { describe, expect, it } from 'vitest';
import {
  loadProgress,
  openingSlide,
  PROGRESS_KEY,
  recordVisit,
  resetProgress,
  saveProgress,
  seenCount,
  type Progress,
} from '../../../src/app/progress/progress';

// A tiny stand-in for localStorage.
function fakeStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(PROGRESS_KEY, initial);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe('loadProgress', () => {
  it('is empty when nothing was saved', () => {
    expect(loadProgress(fakeStorage())).toEqual({});
  });

  it('reads what saveProgress saved', () => {
    const storage = fakeStorage();
    const progress: Progress = { k7f3qa: { slide: 7, seen: [1, 2, 3, 7], done: false } };

    saveProgress(storage, progress);

    expect(loadProgress(storage)).toEqual(progress);
  });

  it('saves in the shape of the spec', () => {
    const storage = fakeStorage();

    saveProgress(storage, { k7f3qa: { slide: 7, seen: [1, 7], done: true } });

    expect(JSON.parse(storage.getItem(PROGRESS_KEY) ?? '')).toEqual({
      k7f3qa: { slide: 7, seen: [1, 7], done: true },
    });
  });

  it('is empty when the saved text is not JSON', () => {
    expect(loadProgress(fakeStorage('{oops'))).toEqual({});
  });

  it('is empty when the saved data is not an object', () => {
    expect(loadProgress(fakeStorage('[1,2]'))).toEqual({});
    expect(loadProgress(fakeStorage('"text"'))).toEqual({});
    expect(loadProgress(fakeStorage('null'))).toEqual({});
  });

  it('drops a deck entry with the wrong shape and keeps the good ones', () => {
    const saved = JSON.stringify({
      good: { slide: 2, seen: [1, 2], done: false },
      noSlide: { seen: [1], done: false },
      badSeen: { slide: 1, seen: 'x', done: false },
      badDone: { slide: 1, seen: [1], done: 'yes' },
      negative: { slide: -3, seen: [1], done: false },
      fraction: { slide: 1.5, seen: [1], done: false },
      badItem: { slide: 1, seen: [1, 'a'], done: false },
      notObject: 5,
    });

    expect(loadProgress(fakeStorage(saved))).toEqual({
      good: { slide: 2, seen: [1, 2], done: false },
    });
  });

  it('is empty when the browser refuses to read (storage blocked)', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      },
    };

    expect(loadProgress(blocked)).toEqual({});
  });
});

describe('saveProgress', () => {
  it('does not fail when the browser refuses to save (storage full or blocked)', () => {
    const blocked = {
      setItem: () => {
        throw new Error('full');
      },
    };

    expect(() => saveProgress(blocked, {})).not.toThrow();
  });
});

describe('recordVisit', () => {
  it('starts a deck: the slide is the last one and it is seen', () => {
    expect(recordVisit({}, 'abc', 1, 10)).toEqual({
      abc: { slide: 1, seen: [1], done: false },
    });
  });

  it('keeps the seen slides sorted, with no repeats', () => {
    let progress = recordVisit({}, 'abc', 3, 10);
    progress = recordVisit(progress, 'abc', 1, 10);
    progress = recordVisit(progress, 'abc', 3, 10);

    expect(progress.abc.seen).toEqual([1, 3]);
  });

  it('saves the slide where the student is now, even when going back', () => {
    let progress = recordVisit({}, 'abc', 5, 10);
    progress = recordVisit(progress, 'abc', 4, 10);

    expect(progress.abc.slide).toBe(4);
    expect(progress.abc.seen).toEqual([4, 5]);
  });

  it('makes the deck done when its last slide is reached', () => {
    const progress = recordVisit({}, 'abc', 10, 10);

    expect(progress.abc.done).toBe(true);
  });

  it('keeps the deck done after the student goes back or restarts', () => {
    let progress = recordVisit({}, 'abc', 10, 10);
    progress = recordVisit(progress, 'abc', 1, 10);

    expect(progress.abc.done).toBe(true);
  });

  it('keeps a done deck done when slides are added, and does not touch other decks', () => {
    const before: Progress = {
      abc: { slide: 10, seen: [10], done: true },
      other: { slide: 2, seen: [2], done: false },
    };

    const after = recordVisit(before, 'abc', 3, 12);

    expect(after.abc.done).toBe(true);
    expect(after.other).toEqual(before.other);
  });

  it('does not change the progress it was given', () => {
    const before: Progress = { abc: { slide: 1, seen: [1], done: false } };

    recordVisit(before, 'abc', 2, 10);

    expect(before).toEqual({ abc: { slide: 1, seen: [1], done: false } });
  });

  it('counts a deck of one slide as done when that slide is reached', () => {
    expect(recordVisit({}, 'abc', 1, 1).abc.done).toBe(true);
  });
});

describe('openingSlide', () => {
  it('is the cover (0) when nothing was saved', () => {
    expect(openingSlide(undefined, 10)).toBe(0);
  });

  it('is the saved slide', () => {
    expect(openingSlide({ slide: 7, seen: [7], done: false }, 10)).toBe(7);
  });

  it('is the last slide when the deck now has fewer slides', () => {
    expect(openingSlide({ slide: 7, seen: [7], done: false }, 5)).toBe(5);
  });

  it('is the cover when the deck has no slides', () => {
    expect(openingSlide({ slide: 3, seen: [3], done: false }, 0)).toBe(0);
  });
});

describe('seenCount', () => {
  it('is 0 when nothing was saved', () => {
    expect(seenCount(undefined, 10)).toBe(0);
  });

  it('is the number of slides seen', () => {
    expect(seenCount({ slide: 3, seen: [1, 3], done: false }, 10)).toBe(2);
  });

  it('is all the slides for a done deck, including slides added later', () => {
    expect(seenCount({ slide: 10, seen: [10], done: true }, 12)).toBe(12);
  });

  it('does not count a seen slide that no longer exists', () => {
    expect(seenCount({ slide: 8, seen: [1, 8], done: false }, 5)).toBe(1);
  });
});

describe('resetProgress', () => {
  it('empties the saved progress and nothing else', () => {
    const storage = fakeStorage(JSON.stringify({ a: { slide: 2, seen: [1, 2], done: false } }));
    resetProgress(storage);
    expect(loadProgress(storage)).toEqual({});
  });
});
