// Shared rules of the animations (docs/specs/content/animation-catalog.md, design/slides.md).

// The state an animation shows. Each step of the block is a full state, so step N shows state N
// (counting from 1). Before the first step nothing is shown (undefined). With no step (a slide
// shown whole) the last state is shown.
export function stateAt<T>(steps: readonly T[], step: number | undefined): T | undefined {
  if (step === undefined) return steps[steps.length - 1];
  if (step <= 0) return undefined;
  return steps[Math.min(step, steps.length) - 1];
}

// The font size of a value on a variable box: a long value shrinks so it stays inside the box.
export function boxValueSize(text: string): number {
  if (text.length <= 7) return 36;
  if (text.length <= 12) return 28;
  if (text.length <= 20) return 22;
  return 18;
}
