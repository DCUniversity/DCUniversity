// Variable boxes beside code stay in one row, and the row is scaled down when it is wider than the
// room beside the code (docs/specs/design/slides.md, Variable boxes). Pixels on the 1440×810 slide.

export const BOX_WIDTH = 243;
export const BOX_GAP = 30; // between boxes beside code
export const MIN_BOX_SCALE = 0.6;

// The width of a row of `count` boxes at full size.
export function boxRowWidth(count: number): number {
  return count === 0 ? 0 : count * BOX_WIDTH + (count - 1) * BOX_GAP;
}

// 1 when the row fits in `room`; otherwise the factor that makes it fit exactly, at least 0.6.
// An unknown room (0 or less) leaves the row at full size.
export function boxScale(count: number, room: number): number {
  if (count === 0 || room <= 0) return 1;
  return Math.max(MIN_BOX_SCALE, Math.min(1, room / boxRowWidth(count)));
}
