import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { appear, MotionRoot, moveInPlace } from '../../../src/app/animations/motionConfig';

describe('appear', () => {
  it('fades a new thing in, from a little smaller', () => {
    expect(appear.initial.opacity).toBe(0);
    expect(appear.initial.scale).toBeLessThan(1);
    expect(appear.animate).toEqual({ opacity: 1, scale: 1 });
  });

  it('is quick: at most 0.3 s, so a click never waits for it', () => {
    expect(appear.transition.duration).toBeGreaterThan(0);
    expect(appear.transition.duration).toBeLessThanOrEqual(0.3);
  });
});

describe('moveInPlace', () => {
  it('moves things that are already there to their new place, without stretching them', () => {
    expect(moveInPlace.layout).toBe('position');
    expect(moveInPlace.transition.duration).toBeLessThanOrEqual(0.3);
  });
});

describe('MotionRoot', () => {
  it('draws what is inside it', () => {
    render(
      <MotionRoot>
        <p>dentro</p>
      </MotionRoot>,
    );

    expect(screen.getByText('dentro')).toBeTruthy();
  });
});
