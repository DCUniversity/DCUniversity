import { describe, expect, it } from 'vitest';
import {
  back,
  blockSteps,
  COVER,
  forward,
  fullyShown,
  isEnd,
  listSteps,
  openAt,
  stepCount,
  type Position,
} from '../../../src/app/navigation/position';
import type { Block, ListItem, Slide } from '../../../src/types/slide';

const run = (text: string) => ({ text, bold: false, italic: false, code: false });
const item = (text: string, children: ListItem[] = []): ListItem => ({ runs: [run(text)], children });
const list = (...items: ListItem[]): Block => ({ kind: 'list', ordered: false, items });
const paragraph: Block = { kind: 'paragraph', runs: [run('texto')] };
const variablesBlock = (steps: number): Block => ({
  kind: 'variables',
  steps: Array.from({ length: steps }, () => ({ variables: [] })),
});
const codeBlock = (steps?: number): Block => ({
  kind: 'code',
  lines: [[]],
  steps:
    steps === undefined
      ? undefined
      : { mode: 'highlight', steps: Array.from({ length: steps }, () => ({ line: 1, variables: [] })) },
});

const section: Slide = { kind: 'section', title: 'Seção' };
const normal = (...body: Block[]): Slide => ({ kind: 'normal', title: 'Slide', body });

describe('listSteps', () => {
  it('counts every item', () => {
    expect(listSteps([item('a'), item('b'), item('c')])).toBe(3);
  });

  it('counts sub-items too, each one its own step', () => {
    expect(listSteps([item('a', [item('a1'), item('a2')]), item('b')])).toBe(4);
  });

  it('is 0 for no items', () => {
    expect(listSteps([])).toBe(0);
  });
});

describe('blockSteps', () => {
  it('counts the items of a list', () => {
    expect(blockSteps(list(item('a'), item('b')))).toBe(2);
  });

  it('counts the steps of code with steps, and 0 for code without', () => {
    expect(blockSteps(codeBlock(3))).toBe(3);
    expect(blockSteps(codeBlock())).toBe(0);
  });

  it('counts the steps of each animation', () => {
    expect(blockSteps(variablesBlock(4))).toBe(4);
    expect(blockSteps({ kind: 'listDiagram', steps: [{ name: 'x', items: [], marks: [] }] })).toBe(1);
    expect(blockSteps({ kind: 'dict', steps: [] })).toBe(0);
    expect(blockSteps({ kind: 'stack', steps: [{ frames: [] }, { frames: [] }] })).toBe(2);
  });

  it('is 0 for blocks with no steps', () => {
    expect(blockSteps(paragraph)).toBe(0);
    expect(blockSteps({ kind: 'image', alt: 'a', src: 'b' })).toBe(0);
    expect(blockSteps({ kind: 'large', lines: [] })).toBe(0);
    expect(blockSteps({ kind: 'output', lines: ['Oi'] })).toBe(0);
  });
});

describe('stepCount', () => {
  it('is 0 for a section slide', () => {
    expect(stepCount(section)).toBe(0);
  });

  it('is 0 for a slide with no steps', () => {
    expect(stepCount(normal(paragraph))).toBe(0);
    expect(stepCount(normal())).toBe(0);
  });

  it('adds the steps of every block, top to bottom', () => {
    expect(stepCount(normal(list(item('a'), item('b')), paragraph, variablesBlock(3)))).toBe(5);
  });
});

// Three slides: a section (0 steps), a list of 2 items, and a paragraph (0 steps).
const slides: Slide[] = [section, normal(list(item('a'), item('b'))), normal(paragraph)];
const at = (slide: number, step: number): Position => ({ slide, step });

describe('forward', () => {
  it('goes from the cover to the first slide with no step shown', () => {
    expect(forward(COVER, slides)).toEqual(at(1, 0));
  });

  it('shows one step at a time, then the next slide', () => {
    expect(forward(at(2, 0), slides)).toEqual(at(2, 1));
    expect(forward(at(2, 1), slides)).toEqual(at(2, 2));
    expect(forward(at(2, 2), slides)).toEqual(at(3, 0));
  });

  it('leaves a slide with no steps in one click', () => {
    expect(forward(at(1, 0), slides)).toEqual(at(2, 0));
  });

  it('opens the end screen after the last slide', () => {
    expect(forward(at(3, 0), slides)).toEqual(at(4, 0));
  });

  it('stays on the end screen', () => {
    expect(forward(at(4, 0), slides)).toEqual(at(4, 0));
  });

  it('goes from the cover to the end screen when the deck has no slides', () => {
    expect(forward(COVER, [])).toEqual(at(1, 0));
  });

  it('opens the end screen after the last step of the last slide', () => {
    const last = [normal(list(item('a')))];

    expect(forward(at(1, 0), last)).toEqual(at(1, 1));
    expect(forward(at(1, 1), last)).toEqual(at(2, 0));
  });
});

describe('back', () => {
  it('undoes one step', () => {
    expect(back(at(2, 2), slides)).toEqual(at(2, 1));
    expect(back(at(2, 1), slides)).toEqual(at(2, 0));
  });

  it('goes to the previous slide, fully shown, from the first step', () => {
    expect(back(at(3, 0), slides)).toEqual(at(2, 2));
  });

  it('goes to a previous slide with no steps as it was', () => {
    expect(back(at(2, 0), slides)).toEqual(at(1, 0));
  });

  it('goes from the first slide to the cover', () => {
    expect(back(at(1, 0), slides)).toEqual(COVER);
  });

  it('stays on the cover', () => {
    expect(back(COVER, slides)).toEqual(COVER);
  });

  it('goes from the end screen to the last slide, fully shown', () => {
    expect(back(at(4, 0), slides)).toEqual(at(3, 0));
  });

  it('goes from the end screen back to a last slide that has steps, all shown', () => {
    const withSteps = [normal(list(item('a'), item('b')))];

    expect(back(at(2, 0), withSteps)).toEqual(at(1, 2));
  });

  it('goes from the end screen to the cover when the deck has no slides', () => {
    expect(back(at(1, 0), [])).toEqual(COVER);
  });
});

describe('isEnd', () => {
  it('is true only after the last slide', () => {
    expect(isEnd(at(4, 0), slides)).toBe(true);
    expect(isEnd(at(3, 0), slides)).toBe(false);
    expect(isEnd(COVER, slides)).toBe(false);
  });

  it('is true right after the cover when the deck has no slides', () => {
    expect(isEnd(at(1, 0), [])).toBe(true);
  });
});

describe('openAt', () => {
  it('opens a slide from its first step', () => {
    expect(openAt(2, slides)).toEqual(at(2, 0));
  });

  it('opens the last slide when the number is past the end (a deck with fewer slides)', () => {
    expect(openAt(9, slides)).toEqual(at(3, 0));
  });

  it('opens the cover for 0, a negative or a broken number', () => {
    expect(openAt(0, slides)).toEqual(COVER);
    expect(openAt(-2, slides)).toEqual(COVER);
    expect(openAt(Number.NaN, slides)).toEqual(COVER);
  });

  it('opens the cover for a deck with no slides', () => {
    expect(openAt(3, [])).toEqual(COVER);
  });

  it('reads a fraction as its whole part', () => {
    expect(openAt(2.7, slides)).toEqual(at(2, 0));
  });
});

describe('fullyShown', () => {
  it('has every step done', () => {
    expect(fullyShown(2, slides)).toEqual(at(2, 2));
    expect(fullyShown(3, slides)).toEqual(at(3, 0));
  });

  it('is the cover for 0 and the last slide for a number past the end', () => {
    expect(fullyShown(0, slides)).toEqual(COVER);
    expect(fullyShown(9, slides)).toEqual(at(3, 0));
  });
});
