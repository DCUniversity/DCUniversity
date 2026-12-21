import { describe, expect, it } from 'vitest';
import { BOX_GAP, BOX_WIDTH, MIN_BOX_SCALE, boxRowWidth, boxScale } from '../../../src/app/animations/boxScale';

describe('boxRowWidth', () => {
  it('is 0 for no boxes, one box wide for one, and adds 30 between boxes', () => {
    expect(boxRowWidth(0)).toBe(0);
    expect(boxRowWidth(1)).toBe(BOX_WIDTH);
    expect(boxRowWidth(3)).toBe(3 * BOX_WIDTH + 2 * BOX_GAP);
  });

  it('uses the sizes of the spec: 243 wide, 30 apart', () => {
    expect([BOX_WIDTH, BOX_GAP]).toEqual([243, 30]);
  });
});

describe('boxScale', () => {
  it('is 1 when the row fits', () => {
    expect(boxScale(2, 600)).toBe(1);
    expect(boxScale(2, boxRowWidth(2))).toBe(1);
  });

  it('shrinks the row to exactly the room when it does not fit', () => {
    expect(boxScale(3, 600)).toBeCloseTo(600 / boxRowWidth(3), 5);
  });

  it('never goes below 0.6', () => {
    expect(MIN_BOX_SCALE).toBe(0.6);
    expect(boxScale(4, 100)).toBe(0.6);
  });

  it('is 1 with no boxes, and when the room is unknown (0 or less)', () => {
    expect(boxScale(0, 600)).toBe(1);
    expect(boxScale(3, 0)).toBe(1);
    expect(boxScale(3, -5)).toBe(1);
  });
});
