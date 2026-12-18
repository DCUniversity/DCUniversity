import type { StackFrame } from '../../types/slide';

// The call stack grows downward as frames pile up, and the footer is below it, so a stack that is
// too tall is scaled down as a whole (docs/specs/design/slides.md, Call stack). All in pixels on the
// 1440×810 slide.

// The height the stack may use: from where it starts (201, 60 under the body's top) to just above
// the footer.
export const STACK_ROOM = 510;

const FRAME_BORDERS = 8; // 4 px at the top and 4 at the bottom
const FRAME_PADDING = 28; // 14 px at the top and 14 at the bottom
const LINE_HEIGHT = 42;
const FRAME_GAP = 8;

// A frame has one line for its name and one per variable.
export function frameHeight(frame: StackFrame): number {
  return FRAME_BORDERS + FRAME_PADDING + LINE_HEIGHT * (1 + frame.variables.length);
}

export function stackHeight(frames: StackFrame[]): number {
  if (frames.length === 0) return 0;
  const heights = frames.reduce((total, frame) => total + frameHeight(frame), 0);
  return heights + FRAME_GAP * (frames.length - 1);
}

// 1 when the stack fits; otherwise the factor that makes it fit exactly.
export function stackScale(frames: StackFrame[]): number {
  return Math.min(1, STACK_ROOM / Math.max(stackHeight(frames), 1));
}
