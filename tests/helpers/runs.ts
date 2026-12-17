import type { Run } from '../../src/types/slide';

// A text run for tests: plain unless flags are given.
export const run = (text: string, flags: Partial<Run> = {}): Run => ({
  text,
  bold: false,
  italic: false,
  code: false,
  ...flags,
});
