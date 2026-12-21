// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  formatReport,
  groupFindings,
  summarize,
  type Finding,
} from '../e2e/overflow/report';

const finding = (overrides: Partial<Finding> = {}): Finding => ({
  deck: 'python/basic/g/d',
  slide: 3,
  step: 1,
  kind: 'footer',
  element: '.slide-code "x = 1"',
  px: 10,
  ...overrides,
});

describe('groupFindings', () => {
  it('returns nothing for no findings', () => {
    expect(groupFindings([])).toEqual([]);
  });

  it('joins the same element on consecutive steps into one line with the range and the largest px', () => {
    const grouped = groupFindings([
      finding({ step: 1, px: 10 }),
      finding({ step: 2, px: 30 }),
      finding({ step: 3, px: 20 }),
    ]);
    expect(grouped).toEqual([
      { deck: 'python/basic/g/d', slide: 3, kind: 'footer', element: '.slide-code "x = 1"', px: 30, firstStep: 1, lastStep: 3 },
    ]);
  });

  it('keeps apart steps that are not consecutive', () => {
    const grouped = groupFindings([finding({ step: 1 }), finding({ step: 4 })]);
    expect(grouped.map((g) => [g.firstStep, g.lastStep])).toEqual([[1, 1], [4, 4]]);
  });

  it('keeps apart other elements, kinds, slides and decks', () => {
    const grouped = groupFindings([
      finding(),
      finding({ element: '.other' }),
      finding({ kind: 'outside' }),
      finding({ slide: 4 }),
      finding({ deck: 'python/basic/g/e' }),
    ]);
    expect(grouped).toHaveLength(5);
  });

  it('sorts by deck, slide, then first step', () => {
    const grouped = groupFindings([
      finding({ deck: 'b', slide: 1 }),
      finding({ deck: 'a', slide: 9 }),
      finding({ deck: 'a', slide: 2, step: 5 }),
      finding({ deck: 'a', slide: 2, step: 1, element: '.z' }),
    ]);
    expect(grouped.map((g) => `${g.deck}:${g.slide}:${g.firstStep}`)).toEqual([
      'a:2:1',
      'a:2:5',
      'a:9:1',
      'b:1:1',
    ]);
  });
});

describe('formatReport', () => {
  it('says that nothing overflows, with the counts', () => {
    const text = formatReport([], { decks: 25, slides: 400 });
    expect(text).toContain('25 decks');
    expect(text).toContain('400 slides');
    expect(text).toContain('No overflow found');
  });

  it('lists the decks with problems, the slides, the steps, the kind and the pixels', () => {
    const grouped = groupFindings([
      finding({ step: 1, px: 12.4 }),
      finding({ step: 2, px: 40 }),
      finding({ slide: 5, step: 0, kind: 'outside', element: '.slide-table', px: 7 }),
    ]);
    const text = formatReport(grouped, { decks: 25, slides: 400 });
    expect(text).toContain('## python/basic/g/d');
    expect(text).toContain('slide 3, steps 1-2: into the footer by 40 px: .slide-code "x = 1"');
    expect(text).toContain('slide 5, step 0: outside the slide by 7 px: .slide-table');
    expect(text).toContain('1 deck with overflow');
  });

  it('names the three kinds in plain words', () => {
    const text = formatReport(
      groupFindings([finding({ kind: 'scrolls', element: '.a' }), finding({ kind: 'outside', element: '.b' })]),
      { decks: 1, slides: 1 },
    );
    expect(text).toContain('hidden or scrolling');
    expect(text).toContain('outside the slide');
  });

  it('lists decks that could not be scanned as errors', () => {
    const text = formatReport([], { decks: 2, slides: 3 }, [{ deck: 'python/x/y/z', reason: 'no slides' }]);
    expect(text).toContain('python/x/y/z: no slides');
    expect(text).not.toContain('No overflow found');
  });
});

describe('summarize', () => {
  it('merges the results of the decks into groups, totals and errors', () => {
    const summary = summarize([
      { deck: 'a', slides: 3, findings: [finding({ deck: 'a' })] },
      { deck: 'b', slides: 4, findings: [], error: { deck: 'b', reason: 'broken' } },
      { deck: 'c', slides: 5, findings: [] },
    ]);
    expect(summary.totals).toEqual({ decks: 3, slides: 12 });
    expect(summary.groups).toHaveLength(1);
    expect(summary.errors).toEqual([{ deck: 'b', reason: 'broken' }]);
    expect(summary.ok).toBe(false);
  });

  it('is ok when nothing was found and nothing failed', () => {
    expect(summarize([{ deck: 'a', slides: 1, findings: [] }]).ok).toBe(true);
    expect(summarize([]).ok).toBe(true);
  });
});
