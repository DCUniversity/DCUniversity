import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StackAnimation } from '../../../../src/app/components/blocks/StackAnimation';
import { sequence, value } from '../../../helpers/pyValues';

const three = value('int', '3');
const two = value('int', '2');

const steps = [
  { frames: [{ name: 'main', variables: [{ name: 'n', value: three }] }] },
  {
    frames: [
      { name: 'main', variables: [{ name: 'n', value: three }] },
      { name: 'fatorial', variables: [{ name: 'n', value: three }] },
    ],
  },
  {
    frames: [
      { name: 'main', variables: [{ name: 'n', value: three }] },
      { name: 'fatorial', variables: [{ name: 'n', value: three }] },
      { name: 'fatorial', variables: [{ name: 'n', value: two }] },
    ],
  },
];

const names = (container: HTMLElement) =>
  [...container.querySelectorAll('.stack-frame-name')].map((element) => element.textContent);
const lines = (frame: Element) =>
  [...frame.querySelectorAll('.stack-line')].map((element) => element.textContent);

describe('StackAnimation', () => {
  it('draws nothing before the first step', () => {
    const { container } = render(<StackAnimation steps={steps} step={0} />);

    expect(container.querySelector('.stack')).toBeNull();
  });

  it('draws the frames with the newest on top', () => {
    const { container } = render(<StackAnimation steps={steps} step={2} />);

    expect(names(container)).toEqual(['fatorial', 'main']);
  });

  it('changes with the step: a new frame is piled on top', () => {
    const { container } = render(<StackAnimation steps={steps} step={3} />);

    expect(names(container)).toEqual(['fatorial', 'fatorial', 'main']);
  });

  it('draws the last state when no step is given', () => {
    const { container } = render(<StackAnimation steps={steps} />);

    expect(container.querySelectorAll('.stack-frame')).toHaveLength(3);
  });

  it('draws each variable of a frame as a name = value line, as written', () => {
    const many = [
      {
        frames: [
          {
            name: 'f',
            variables: [
              { name: 'n', value: three },
              { name: 'nome', value: value('str', "'oi'", 'oi') },
              { name: 'v', value: sequence('list', '[1, 2]', []) },
            ],
          },
        ],
      },
    ];
    const { container } = render(<StackAnimation steps={many} step={1} />);

    expect(lines(container.querySelector('.stack-frame')!)).toEqual([
      'n = 3',
      "nome = 'oi'",
      'v = [1, 2]',
    ]);
  });

  it('marks only the top frame (the newest) as the top one', () => {
    const { container } = render(<StackAnimation steps={steps} step={3} />);

    const tops = [...container.querySelectorAll('.stack-frame')].map((frame) =>
      frame.classList.contains('stack-frame-top'),
    );
    expect(tops).toEqual([true, false, false]);
  });

  it('draws a frame with no variables as its name only', () => {
    const bare = [{ frames: [{ name: 'main', variables: [] }] }];
    const { container } = render(<StackAnimation steps={bare} step={1} />);

    expect(names(container)).toEqual(['main']);
    expect(container.querySelectorAll('.stack-line')).toHaveLength(0);
  });

  it('does not scale a stack that fits', () => {
    const { container } = render(<StackAnimation steps={steps} step={3} />);

    expect((container.querySelector('.stack') as HTMLElement).style.transform).toBe('');
  });

  it('scales the whole stack down when it gets too tall, a little more with each new frame', () => {
    const frame = (index: number) => ({ name: `f${index}`, variables: [{ name: 'n', value: three }] });
    const tall = [1, 2, 3, 4, 5, 6, 7].map((count) => ({
      frames: Array.from({ length: count }, (_, index) => frame(index)),
    }));
    const scaleAt = (step: number) => {
      const { container } = render(<StackAnimation steps={tall} step={step} />);
      const transform = (container.querySelector('.stack') as HTMLElement).style.transform;
      return transform === '' ? 1 : Number(/scale\(([\d.]+)\)/.exec(transform)![1]);
    };

    expect(scaleAt(4)).toBe(1);
    expect(scaleAt(5)).toBeLessThan(1);
    expect(scaleAt(6)).toBeLessThan(scaleAt(5));
    expect(scaleAt(7)).toBeLessThan(scaleAt(6));
  });

  it('starts each new frame transparent, so it can fade in', () => {
    const { container } = render(<StackAnimation steps={steps} step={1} />);

    const frame = container.querySelector('.stack-frame') as HTMLElement;
    expect(Number(frame.style.opacity)).toBeLessThan(0.05); // Motion starts at 0.001
  });

  it('draws an empty stack as nothing inside', () => {
    const none = [{ frames: [] }];
    const { container } = render(<StackAnimation steps={none} step={1} />);

    expect(container.querySelectorAll('.stack-frame')).toHaveLength(0);
  });
});
