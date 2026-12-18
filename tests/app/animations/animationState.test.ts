import { describe, expect, it } from 'vitest';
import { boxValueSize, stateAt } from '../../../src/app/animations/animationState';

describe('stateAt', () => {
  const steps = ['a', 'b', 'c'];

  it('shows nothing before the first step', () => {
    expect(stateAt(steps, 0)).toBeUndefined();
  });

  it('shows step N as state N (counting from 1)', () => {
    expect(stateAt(steps, 1)).toBe('a');
    expect(stateAt(steps, 2)).toBe('b');
    expect(stateAt(steps, 3)).toBe('c');
  });

  it('shows the last state when no step is given (a slide shown whole)', () => {
    expect(stateAt(steps, undefined)).toBe('c');
  });

  it('keeps a step past the end on the last state', () => {
    expect(stateAt(steps, 9)).toBe('c');
  });

  it('shows nothing when there are no steps at all', () => {
    expect(stateAt([], undefined)).toBeUndefined();
    expect(stateAt([], 1)).toBeUndefined();
  });
});

describe('boxValueSize', () => {
  it('is 36 up to 7 characters', () => {
    expect(boxValueSize('')).toBe(36);
    expect(boxValueSize('42')).toBe(36);
    expect(boxValueSize("'abcde'")).toBe(36); // 7
  });

  it('is 28 up to 12 characters', () => {
    expect(boxValueSize('12345678')).toBe(28);
    expect(boxValueSize('123456789012')).toBe(28);
  });

  it('is 22 up to 20 characters', () => {
    expect(boxValueSize('1234567890123')).toBe(22);
    expect(boxValueSize('12345678901234567890')).toBe(22);
  });

  it('is 18 beyond that', () => {
    expect(boxValueSize('123456789012345678901')).toBe(18);
  });
});
