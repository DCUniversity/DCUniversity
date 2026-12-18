import { describe, expect, it } from 'vitest';
import { STACK_ROOM, frameHeight, stackHeight, stackScale } from '../../../src/app/animations/stackScale';
import { value } from '../../helpers/pyValues';

const frame = (variables: number) => ({
  name: 'f',
  variables: Array.from({ length: variables }, (_, index) => ({
    name: `v${index}`,
    value: value('int', '1'),
  })),
});

describe('frameHeight', () => {
  it('is the 4 px borders, 14 padding at top and bottom and 42 per line (name and variables)', () => {
    expect(frameHeight(frame(0))).toBe(8 + 28 + 42);
    expect(frameHeight(frame(1))).toBe(8 + 28 + 84);
    expect(frameHeight(frame(3))).toBe(8 + 28 + 168);
  });
});

describe('stackHeight', () => {
  it('is 0 for no frames', () => {
    expect(stackHeight([])).toBe(0);
  });

  it('adds the frames and 8 between them', () => {
    expect(stackHeight([frame(1)])).toBe(120);
    expect(stackHeight([frame(1), frame(1)])).toBe(120 + 8 + 120);
  });
});

describe('stackScale', () => {
  it('is 1 when the stack fits the room above the footer', () => {
    expect(stackScale([frame(1), frame(1), frame(1)])).toBe(1);
    expect(stackScale([])).toBe(1);
  });

  it('is below 1 when the stack is taller than the room, so it fits exactly', () => {
    const frames = [frame(1), frame(1), frame(1), frame(1), frame(1), frame(1)];

    const scale = stackScale(frames);

    expect(scale).toBeLessThan(1);
    expect(stackHeight(frames) * scale).toBeCloseTo(STACK_ROOM, 5);
  });

  it('keeps shrinking as more frames are piled up', () => {
    const five = stackScale(Array.from({ length: 5 }, () => frame(1)));
    const six = stackScale(Array.from({ length: 6 }, () => frame(1)));
    const ten = stackScale(Array.from({ length: 10 }, () => frame(1)));

    expect(six).toBeLessThan(five);
    expect(ten).toBeLessThan(six);
  });

  it('also shrinks a stack of few frames with many variables', () => {
    expect(stackScale([frame(12)])).toBeLessThan(1);
  });
});
