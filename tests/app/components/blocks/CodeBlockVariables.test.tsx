import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CodeBlock } from '../../../../src/app/components/blocks/CodeBlock';
import { value } from '../../../helpers/pyValues';

const lines = [
  [{ text: 'total = 0', light: '#000', dark: '#fff' }],
  [{ text: 'n = 1', light: '#000', dark: '#fff' }],
  [{ text: 'total = total + n', light: '#000', dark: '#fff' }],
];

const steps = {
  mode: 'highlight' as const,
  steps: [
    { line: 1, variables: [{ name: 'total', value: value('int', '0') }] },
    {
      line: 2,
      variables: [
        { name: 'total', value: value('int', '0') },
        { name: 'n', value: value('int', '1') },
      ],
    },
    {
      line: 3,
      variables: [
        { name: 'total', value: value('int', '1') },
        { name: 'n', value: value('int', '1') },
      ],
    },
  ],
};

const names = (container: HTMLElement) =>
  [...container.querySelectorAll('.variable-name')].map((element) => element.textContent);
const values = (container: HTMLElement) =>
  [...container.querySelectorAll('.variable-box-value')].map((element) => element.textContent);

describe('CodeBlock variables', () => {
  it('draws the variables of the current step as boxes to the right of the code', () => {
    const { container } = render(<CodeBlock lines={lines} steps={steps} step={2} />);

    expect(names(container)).toEqual(['total', 'n']);
    expect(values(container)).toEqual(['0', '1']);
    const row = container.querySelector('.slide-code-row')!;
    expect([...row.children].map((child) => child.className)).toEqual([
      'slide-code',
      'slide-code-variables',
    ]);
  });

  it('shows the changed value at a later step', () => {
    const { container } = render(<CodeBlock lines={lines} steps={steps} step={3} />);

    expect(values(container)).toEqual(['1', '1']);
  });

  it('shows no boxes before the first step, but keeps the code where it is', () => {
    const { container } = render(<CodeBlock lines={lines} steps={steps} step={0} />);

    expect(container.querySelectorAll('.variable-box')).toHaveLength(0);
    expect(container.querySelector('.slide-code-row > .slide-code')).not.toBeNull();
  });

  it('shows no boxes when the block is shown whole, without a step', () => {
    const { container } = render(<CodeBlock lines={lines} steps={steps} />);

    expect(container.querySelectorAll('.variable-box')).toHaveLength(0);
  });

  it('shows no boxes at a step that has no variables, and keeps the code where it is', () => {
    const mixed = {
      mode: 'highlight' as const,
      steps: [
        { line: 1, variables: [{ name: 'a', value: value('int', '1') }] },
        { line: 2, variables: [] },
      ],
    };
    const { container } = render(<CodeBlock lines={lines} steps={mixed} step={2} />);

    expect(container.querySelectorAll('.variable-box')).toHaveLength(0);
    expect(container.querySelector('.slide-code-row > .slide-code')).not.toBeNull();
  });

  it('does not add the row when no step of the block has variables', () => {
    const plain = {
      mode: 'highlight' as const,
      steps: [
        { line: 1, variables: [] },
        { line: 2, variables: [] },
      ],
    };
    const { container } = render(<CodeBlock lines={lines} steps={plain} step={1} />);

    expect(container.querySelector('.slide-code-row')).toBeNull();
    expect(container.firstElementChild?.className).toBe('slide-code');
  });

  it('does not add the row to a code block with no steps', () => {
    const { container } = render(<CodeBlock lines={lines} />);

    expect(container.querySelector('.slide-code-row')).toBeNull();
  });

  it('still lights the line of the step beside the boxes', () => {
    const { container } = render(<CodeBlock lines={lines} steps={steps} step={2} />);

    const lit = [...container.querySelectorAll('.slide-code-line')].map((line) =>
      line.classList.contains('slide-code-line-lit'),
    );
    expect(lit).toEqual([false, true, false]);
  });
});
