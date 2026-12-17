import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CodeBlock } from '../../../../src/app/components/blocks/CodeBlock';
import { lineOf } from '../../../helpers/code';

const lines = [lineOf('total', ' = 0'), [], lineOf('print(total)')];

describe('CodeBlock', () => {
  it('draws one row per line, blank lines included, in order', () => {
    const { container } = render(<CodeBlock lines={lines} />);

    const rows = [...container.querySelectorAll('.slide-code > .slide-code-line')];
    expect(rows.map((row) => row.querySelector('.slide-code-text')?.textContent)).toEqual([
      'total = 0',
      '',
      'print(total)',
    ]);
  });

  it('numbers the lines from 1', () => {
    const { container } = render(<CodeBlock lines={lines} />);

    const numbers = [...container.querySelectorAll('.slide-code-number')];
    expect(numbers.map((number) => number.textContent)).toEqual(['1', '2', '3']);
  });

  it('draws the colored pieces of a line', () => {
    const { container } = render(<CodeBlock lines={lines} />);

    const first = container.querySelector('.slide-code-line .slide-code-text');
    expect([...first!.querySelectorAll('span.token')].map((piece) => piece.textContent)).toEqual([
      'total',
      ' = 0',
    ]);
  });

  describe('steps', () => {
    const step = (line: number) => ({ line, variables: [] });
    const rowClasses = (container: HTMLElement) =>
      [...container.querySelectorAll('.slide-code-line')].map((row) => row.className);

    it('draws every line normally when there are no steps', () => {
      const { container } = render(<CodeBlock lines={lines} />);

      expect(rowClasses(container)).toEqual(['slide-code-line', 'slide-code-line', 'slide-code-line']);
    });

    it('highlight: lights no line before the first step, and keeps every line visible', () => {
      const steps = { mode: 'highlight' as const, steps: [step(1), step(3)] };

      const { container } = render(<CodeBlock lines={lines} steps={steps} step={0} />);

      expect(rowClasses(container)).toEqual(['slide-code-line', 'slide-code-line', 'slide-code-line']);
    });

    it('highlight: lights the line of the current step', () => {
      const steps = { mode: 'highlight' as const, steps: [step(1), step(3)] };

      const first = render(<CodeBlock lines={lines} steps={steps} step={1} />);
      expect(rowClasses(first.container)).toEqual([
        'slide-code-line slide-code-line-lit',
        'slide-code-line',
        'slide-code-line',
      ]);
      first.unmount();

      const second = render(<CodeBlock lines={lines} steps={steps} step={2} />);
      expect(rowClasses(second.container)).toEqual([
        'slide-code-line',
        'slide-code-line',
        'slide-code-line slide-code-line-lit',
      ]);
    });

    it('reveal: hides every line before the first step', () => {
      const steps = { mode: 'reveal' as const, steps: [step(1), step(3)] };

      const { container } = render(<CodeBlock lines={lines} steps={steps} step={0} />);

      expect(rowClasses(container)).toEqual([
        'slide-code-line slide-step-hidden',
        'slide-code-line slide-step-hidden',
        'slide-code-line slide-step-hidden',
      ]);
    });

    it('reveal: shows the line of the step and every line before it, and lights the step line', () => {
      const steps = { mode: 'reveal' as const, steps: [step(1), step(3)] };

      const { container } = render(<CodeBlock lines={lines} steps={steps} step={2} />);

      expect(rowClasses(container)).toEqual([
        'slide-code-line',
        'slide-code-line',
        'slide-code-line slide-code-line-lit',
      ]);
    });

    it('reveal: keeps the lines after the current step hidden', () => {
      const steps = { mode: 'reveal' as const, steps: [step(1), step(3)] };

      const { container } = render(<CodeBlock lines={lines} steps={steps} step={1} />);

      expect(rowClasses(container)).toEqual([
        'slide-code-line slide-code-line-lit',
        'slide-code-line slide-step-hidden',
        'slide-code-line slide-step-hidden',
      ]);
    });

    it('shows the last step when the step count is past the end', () => {
      const steps = { mode: 'highlight' as const, steps: [step(1), step(3)] };

      const { container } = render(<CodeBlock lines={lines} steps={steps} step={9} />);

      expect(rowClasses(container)[2]).toContain('slide-code-line-lit');
    });
  });
});
