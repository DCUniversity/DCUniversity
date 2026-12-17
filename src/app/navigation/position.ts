import type { Block, ListItem, Slide } from '../../types/slide';

// Where the student is in a deck. slide 0 is the cover, 1 to n are the slides, n + 1 is the end
// screen. step is how many steps of the slide are shown (0 = none yet).
export interface Position {
  slide: number;
  step: number;
}

export const COVER: Position = { slide: 0, step: 0 };

// Steps of a list: every item and every sub-item is one.
export function listSteps(items: ListItem[]): number {
  return items.reduce((total, item) => total + 1 + listSteps(item.children), 0);
}

export function blockSteps(block: Block): number {
  switch (block.kind) {
    case 'list':
      return listSteps(block.items);
    case 'code':
      return block.steps?.steps.length ?? 0;
    case 'variables':
    case 'listDiagram':
    case 'dict':
    case 'stack':
      return block.steps.length;
    default:
      return 0;
  }
}

// Steps of a slide: the sum over its blocks. A section slide has none.
export function stepCount(slide: Slide): number {
  if (slide.kind === 'section') return 0;
  return slide.body.reduce((total, block) => total + blockSteps(block), 0);
}

// Steps of slide number `slideNumber` (1 to n).
const stepsOf = (slideNumber: number, slides: Slide[]) => stepCount(slides[slideNumber - 1]);

export function isEnd(position: Position, slides: Slide[]): boolean {
  return position.slide > slides.length;
}

// One click forward: the next step, else the next slide, else the end screen.
export function forward(position: Position, slides: Slide[]): Position {
  if (isEnd(position, slides)) return position;
  if (position.slide >= 1 && position.step < stepsOf(position.slide, slides)) {
    return { slide: position.slide, step: position.step + 1 };
  }
  return { slide: position.slide + 1, step: 0 };
}

// One step back: the previous step, else the previous slide fully shown, else the cover.
export function back(position: Position, slides: Slide[]): Position {
  if (position.step > 0) return { slide: position.slide, step: position.step - 1 };
  if (position.slide <= 0) return COVER;
  return fullyShown(Math.min(position.slide - 1, slides.length), slides);
}

// Keeps a slide number inside the deck: a broken or negative number is the cover.
function clampSlide(slideNumber: number, slides: Slide[]): number {
  if (!Number.isFinite(slideNumber) || slideNumber < 1) return 0;
  return Math.min(Math.floor(slideNumber), slides.length);
}

// The slide opened from its first step (a saved slide or an address), kept inside the deck.
// 0 or less is the cover.
export function openAt(slideNumber: number, slides: Slide[]): Position {
  return { slide: clampSlide(slideNumber, slides), step: 0 };
}

// A slide shown whole: every step done.
export function fullyShown(slideNumber: number, slides: Slide[]): Position {
  const slide = clampSlide(slideNumber, slides);
  return { slide, step: slide === 0 ? 0 : stepsOf(slide, slides) };
}
