// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { declarationsOf, pixels } from '../../helpers/css';

// The end screen look (docs/specs/design/slides.md), read from the stylesheet.
describe('end screen sizes', () => {
  it('has a title bigger than a normal slide title but smaller than before (80)', () => {
    const size = pixels('.end-title', 'font-size');

    expect(size).toBeGreaterThan(pixels('.slide-title', 'font-size'));
    expect(size).toBeLessThan(80);
  });

  it('has list text bigger than normal slide text but smaller than before (34)', () => {
    const size = pixels('.end-summary', 'font-size');

    expect(size).toBeGreaterThan(pixels('.slide-list', 'font-size'));
    expect(size).toBeLessThan(34);
  });

  it('has an intro line smaller than before (36) and bigger than normal text', () => {
    const size = pixels('.end-intro', 'font-size');

    expect(size).toBeGreaterThan(pixels('.slide-list', 'font-size'));
    expect(size).toBeLessThan(36);
  });

  it('keeps every line taller than its text', () => {
    for (const selector of ['.end-title', '.end-intro', '.end-summary']) {
      expect(pixels(selector, 'line-height')).toBeGreaterThan(pixels(selector, 'font-size'));
    }
  });
});

describe('end screen buttons hover', () => {
  it.each(['.end-button-filled', '.end-button-outline', '.end-button-text'])(
    '%s changes on hover',
    (selector) => {
      expect(declarationsOf(`${selector}:hover`)).not.toBe('');
    },
  );

  it('inverts the colors: a filled button becomes outlined, the others become filled', () => {
    expect(declarationsOf('.end-button-filled:hover')).toMatch(/background:\s*var\(--background\)/);
    expect(declarationsOf('.end-button-filled:hover')).toMatch(/color:\s*var\(--accent\)/);
    for (const selector of ['.end-button-outline:hover', '.end-button-text:hover']) {
      expect(declarationsOf(selector)).toMatch(/background:\s*var\(--accent\)/);
      expect(declarationsOf(selector)).toMatch(/color:\s*var\(--background\)/);
    }
  });

  it('is only a color change: nothing moves and there is no shadow', () => {
    for (const selector of ['.end-button', '.end-button:hover', '.end-button-filled:hover', '.end-button-outline:hover', '.end-button-text:hover', '.end-button:active']) {
      expect(declarationsOf(selector)).not.toMatch(/transform|box-shadow|filter/);
    }
  });

  it('changes at once, with no fade (a fade from a transparent background flickers)', () => {
    for (const selector of ['.end-button', '.end-button-outline', '.end-button-text', '.end-button-filled']) {
      expect(declarationsOf(selector)).not.toMatch(/transition/);
    }
  });

  it('shows a focus ring for the keyboard', () => {
    expect(declarationsOf('.end-button:focus-visible')).toMatch(/outline:/);
  });
});
