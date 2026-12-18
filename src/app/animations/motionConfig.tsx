import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

// How the animations move (docs/specs/design/slides.md, Motion). Things added appear, things that
// stay move to their new place, changed ones update in place, removed ones disappear at once.
// Everything is quick, so a click never waits for it.

// A new thing fades in, from a little smaller.
export const appear = {
  initial: { opacity: 0, scale: 0.92 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.25 },
};

// A thing that is already there slides to its new place when others come or go. "position" moves
// it without stretching it, so nothing gets distorted when its size changes.
export const moveInPlace = {
  layout: 'position' as const,
  transition: { duration: 0.3 },
};

// Props for an element that appears and then moves in place when its neighbours change.
export const fadeInAndMove = {
  initial: appear.initial,
  animate: appear.animate,
  layout: moveInPlace.layout,
  transition: { duration: appear.transition.duration },
};

// Put around the slides: when the computer is set to reduce motion, the movement and the scaling
// are turned off (the fade stays, it does not move anything).
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
