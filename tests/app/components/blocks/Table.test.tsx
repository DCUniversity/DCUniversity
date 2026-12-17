import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Table } from '../../../../src/app/components/blocks/Table';
import { run } from '../../../helpers/runs';

const header = [[run('Símbolo')], [run('O que faz')]];
const rows = [
  [[run('+')], [run('soma')]],
  [[run('-')], [run('subtrai')]],
];

describe('Table', () => {
  it('draws the header cells as th, in order', () => {
    const { container } = render(<Table header={header} rows={rows} />);

    const cells = [...container.querySelectorAll('table.slide-table thead th')];
    expect(cells.map((cell) => cell.textContent)).toEqual(['Símbolo', 'O que faz']);
  });

  it('draws one tr per row, with its cells as td, in order', () => {
    const { container } = render(<Table header={header} rows={rows} />);

    const lines = [...container.querySelectorAll('tbody tr')];
    expect(lines.map((line) => [...line.querySelectorAll('td')].map((cell) => cell.textContent))).toEqual([
      ['+', 'soma'],
      ['-', 'subtrai'],
    ]);
  });

  it('draws formatted text inside a cell', () => {
    const { container } = render(
      <Table header={[[run('A')]]} rows={[[[run('x', { bold: true }), run('y', { code: true })]]]} />,
    );

    expect(container.querySelector('td strong')?.textContent).toBe('x');
    expect(container.querySelector('td code')?.textContent).toBe('y');
  });

  it('draws a table with only a header', () => {
    const { container } = render(<Table header={header} rows={[]} />);

    expect(container.querySelectorAll('tbody tr')).toHaveLength(0);
    expect(container.querySelectorAll('th')).toHaveLength(2);
  });
});
