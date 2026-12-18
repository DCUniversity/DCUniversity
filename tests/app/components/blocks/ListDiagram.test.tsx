import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ListDiagram } from '../../../../src/app/components/blocks/ListDiagram';
import { sequence, value } from '../../../helpers/pyValues';

const ana = value('str', "'ana'", 'ana');
const bia = value('str', "'bia'", 'bia');
const caio = value('str', "'caio'", 'caio');

const steps = [
  { name: 'nomes', items: [ana, bia], marks: [] },
  { name: 'nomes', items: [ana, bia, caio], marks: [{ path: [1] }] },
  { name: 'nomes', items: [ana, bia, caio], marks: [{ path: [], slice: { from: 0, to: 2 } }] },
];

const texts = (container: HTMLElement, selector: string) =>
  [...container.querySelectorAll(selector)].map((element) => element.textContent);
// The cells of the top row only (not the ones nested inside a cell).
const topCells = (container: HTMLElement) =>
  container.querySelectorAll('.list-diagram > .list-row > .list-slot > .list-cell');

describe('ListDiagram', () => {
  it('draws nothing before the first step', () => {
    const { container } = render(<ListDiagram steps={steps} step={0} />);

    expect(container.querySelector('.list-diagram')).toBeNull();
  });

  it('draws the name, then one cell per item with its index below', () => {
    const { container } = render(<ListDiagram steps={steps} step={1} />);

    expect(container.querySelector('.list-diagram-name')?.textContent).toBe('nomes');
    expect(texts(container, '.list-diagram > .list-row > .list-slot > .list-cell')).toEqual([
      "'ana'",
      "'bia'",
    ]);
    expect(texts(container, '.list-diagram > .list-row > .list-slot > .list-index')).toEqual([
      '0',
      '1',
    ]);
  });

  it('changes with the step: a new item appears', () => {
    const { container } = render(<ListDiagram steps={steps} step={2} />);

    expect(topCells(container)).toHaveLength(3);
  });

  it('draws the last state when no step is given', () => {
    const { container } = render(<ListDiagram steps={steps} />);

    expect(topCells(container)).toHaveLength(3);
  });

  it('marks the cell of a mark', () => {
    const { container } = render(<ListDiagram steps={steps} step={2} />);

    const marked = [...topCells(container)].map((cell) =>
      cell.classList.contains('list-cell-marked'),
    );
    expect(marked).toEqual([false, true, false]);
  });

  it('marks every cell of a slice', () => {
    const { container } = render(<ListDiagram steps={steps} step={3} />);

    const marked = [...topCells(container)].map((cell) =>
      cell.classList.contains('list-cell-marked'),
    );
    expect(marked).toEqual([true, true, false]);
  });

  it('draws a nested list and a tuple as smaller cells inside the cell, with their own indexes', () => {
    const matrix = [
      {
        name: 'm',
        items: [
          sequence('list', '[1, 2]', [value('int', '1'), value('int', '2')]),
          sequence('tuple', '(3,)', [value('int', '3')]),
        ],
        marks: [{ path: [0, 1] }],
      },
    ];
    const { container } = render(<ListDiagram steps={matrix} step={1} />);

    const outer = topCells(container);
    expect(outer).toHaveLength(2);
    expect(texts(outer[0] as HTMLElement, '.list-cell-nested')).toEqual(['1', '2']);
    expect(texts(outer[1] as HTMLElement, '.list-cell-nested')).toEqual(['3']);
    expect(texts(outer[0] as HTMLElement, '.list-index')).toEqual(['0', '1']);
    expect(outer[0].querySelectorAll('.list-cell-marked')).toHaveLength(1);
    expect(outer[0].classList.contains('list-cell-marked')).toBe(false);
  });

  it('draws a dictionary and a set as the text written in the deck, in one cell', () => {
    const mixed = [
      {
        name: 'itens',
        items: [value('dict', "{'a': 1}"), value('set', '{1, 2}')],
        marks: [],
      },
    ];
    const { container } = render(<ListDiagram steps={mixed} step={1} />);

    expect(texts(container, '.list-diagram > .list-row > .list-slot > .list-cell')).toEqual([
      "{'a': 1}",
      '{1, 2}',
    ]);
  });

  it('marks the whole cell of a dictionary when the mark goes inside it', () => {
    const mixed = [
      { name: 'itens', items: [value('dict', "{'a': 1}")], marks: [{ path: [0, 0] }] },
    ];
    const { container } = render(<ListDiagram steps={mixed} step={1} />);

    expect(topCells(container)[0].classList.contains('list-cell-marked')).toBe(true);
  });

  it('draws an empty list as its name and no cells, and an empty inner list as its text', () => {
    const empty = [{ name: 'vazia', items: [], marks: [] }];
    const first = render(<ListDiagram steps={empty} step={1} />);
    expect(first.container.querySelector('.list-diagram-name')?.textContent).toBe('vazia');
    expect(topCells(first.container)).toHaveLength(0);

    const inner = [{ name: 'm', items: [sequence('list', '[]', [])], marks: [] }];
    const second = render(<ListDiagram steps={inner} step={1} />);
    expect(topCells(second.container)[0].textContent).toBe('[]');
  });
});
