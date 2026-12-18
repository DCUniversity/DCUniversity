import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CellRow } from '../../../../src/app/components/blocks/CellRow';
import { sequence, value } from '../../../helpers/pyValues';

describe('CellRow', () => {
  it('draws one cell per item with its index', () => {
    const { container } = render(
      <CellRow items={[value('int', '1'), value('int', '2')]} path={[]} marked={new Set()} />,
    );

    expect([...container.querySelectorAll('.list-cell')].map((cell) => cell.textContent)).toEqual([
      '1',
      '2',
    ]);
    expect([...container.querySelectorAll('.list-index')].map((i) => i.textContent)).toEqual([
      '0',
      '1',
    ]);
  });

  it('marks the cells whose key is in the set, by their path', () => {
    const { container } = render(
      <CellRow
        items={[value('int', '1'), value('int', '2')]}
        path={[3]}
        marked={new Set(['3.1'])}
      />,
    );

    const marked = [...container.querySelectorAll('.list-cell')].map((cell) =>
      cell.classList.contains('list-cell-marked'),
    );
    expect(marked).toEqual([false, true]);
  });

  it('starts each new cell transparent, so it can fade in', () => {
    const { container } = render(
      <CellRow items={[value('int', '1')]} path={[]} marked={new Set()} />,
    );

    const slot = container.querySelector('.list-slot') as HTMLElement;
    expect(Number(slot.style.opacity)).toBeLessThan(0.05); // Motion starts at 0.001
  });

  it('draws a row that has a path as a nested row of smaller cells', () => {
    const { container } = render(
      <CellRow items={[value('int', '1')]} path={[0]} marked={new Set()} />,
    );

    expect(container.querySelector('.list-row-nested .list-cell-nested')).not.toBeNull();
  });

  it('draws a list inside a cell as a row inside it', () => {
    const { container } = render(
      <CellRow
        items={[sequence('list', '[1]', [value('int', '1')])]}
        path={[]}
        marked={new Set()}
      />,
    );

    expect(container.querySelectorAll('.list-cell .list-row .list-cell-nested')).toHaveLength(1);
  });
});
