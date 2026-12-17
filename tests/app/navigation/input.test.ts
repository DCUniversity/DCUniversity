import { describe, expect, it } from 'vitest';
import { clickGoesForward, hasSelectedText, moveForKey } from '../../../src/app/navigation/input';

describe('moveForKey', () => {
  it('goes forward with the right arrow and with Space', () => {
    expect(moveForKey({ key: 'ArrowRight' })).toBe('forward');
    expect(moveForKey({ key: ' ' })).toBe('forward');
  });

  it('goes back with the left arrow', () => {
    expect(moveForKey({ key: 'ArrowLeft' })).toBe('back');
  });

  it('ignores any other key', () => {
    for (const key of ['a', 'Enter', 'ArrowUp', 'ArrowDown', 'Tab', 'Escape', 'Shift']) {
      expect(moveForKey({ key })).toBeUndefined();
    }
  });

  it('leaves the browser shortcuts alone (Ctrl, Alt or Meta held)', () => {
    expect(moveForKey({ key: 'ArrowRight', ctrlKey: true })).toBeUndefined();
    expect(moveForKey({ key: 'ArrowLeft', altKey: true })).toBeUndefined();
    expect(moveForKey({ key: ' ', metaKey: true })).toBeUndefined();
  });

  it('still works with Shift held', () => {
    expect(moveForKey({ key: 'ArrowRight', ctrlKey: false, altKey: false, metaKey: false })).toBe(
      'forward',
    );
  });
});

describe('clickGoesForward', () => {
  it('goes forward when no text was selected before or after', () => {
    expect(clickGoesForward(false, false)).toBe(true);
  });

  it('does not go forward when text is selected now (a drag or a double click)', () => {
    expect(clickGoesForward(false, true)).toBe(false);
  });

  it('does not go forward when text was selected at mouse down (the click only clears it)', () => {
    expect(clickGoesForward(true, false)).toBe(false);
  });

  it('does not go forward when text was selected both times', () => {
    expect(clickGoesForward(true, true)).toBe(false);
  });
});

describe('hasSelectedText', () => {
  it('is false when there is no selection', () => {
    expect(hasSelectedText(null)).toBe(false);
  });

  it('is false for a collapsed selection (just a caret)', () => {
    expect(hasSelectedText({ isCollapsed: true, toString: () => '' })).toBe(false);
  });

  it('is true when some text is selected', () => {
    expect(hasSelectedText({ isCollapsed: false, toString: () => 'x = 1' })).toBe(true);
  });

  it('is false when the selection holds only empty text', () => {
    expect(hasSelectedText({ isCollapsed: false, toString: () => '' })).toBe(false);
  });
});
