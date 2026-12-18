import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VariablesAnimation } from '../../../../src/app/components/blocks/VariablesAnimation';
import { value } from '../../../helpers/pyValues';

const steps = [
  { variables: [{ name: 'a', value: value('int', '2') }] },
  {
    variables: [
      { name: 'a', value: value('int', '2') },
      { name: 'b', value: value('str', "'oi'", 'oi') },
    ],
  },
  {
    variables: [
      { name: 'a', value: value('int', '5') },
      { name: 'b', value: value('str', "'oi'", 'oi') },
    ],
  },
];

const names = (container: HTMLElement) =>
  [...container.querySelectorAll('.variable-name')].map((element) => element.textContent);
const values = (container: HTMLElement) =>
  [...container.querySelectorAll('.variable-box-value')].map((element) => element.textContent);

describe('VariablesAnimation', () => {
  it('draws nothing before the first step', () => {
    const { container } = render(<VariablesAnimation steps={steps} step={0} />);

    expect(container.querySelectorAll('.variable-box')).toHaveLength(0);
  });

  it('draws the state of the current step, with every variable of it, in order', () => {
    const { container } = render(<VariablesAnimation steps={steps} step={2} />);

    expect(names(container)).toEqual(['a', 'b']);
    expect(values(container)).toEqual(['2', "'oi'"]);
  });

  it('shows the changed value of a variable at a later step', () => {
    const { container } = render(<VariablesAnimation steps={steps} step={3} />);

    expect(values(container)).toEqual(['5', "'oi'"]);
  });

  it('draws the last state when no step is given', () => {
    const { container } = render(<VariablesAnimation steps={steps} />);

    expect(names(container)).toEqual(['a', 'b']);
    expect(values(container)).toEqual(['5', "'oi'"]);
  });

  it('starts each new box transparent, so it can fade in', () => {
    const { container } = render(<VariablesAnimation steps={steps} step={1} />);

    const group = container.querySelector('.variable-group') as HTMLElement;
    expect(Number(group.style.opacity)).toBeLessThan(0.05); // Motion starts at 0.001
  });

  it('draws one group per variable, inside the row', () => {
    const { container } = render(<VariablesAnimation steps={steps} step={2} />);

    expect(container.querySelectorAll('.variables > .variable-group')).toHaveLength(2);
  });
});
