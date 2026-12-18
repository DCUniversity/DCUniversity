import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DictDiagram } from '../../../../src/app/components/blocks/DictDiagram';
import { sequence, value } from '../../../helpers/pyValues';

const ana = value('str', "'ana'", 'ana');
const bia = value('str', "'bia'", 'bia');
const caio = value('str', "'caio'", 'caio');
const eight = value('int', '8');
const nine = value('int', '9');
const seven = value('int', '7');

const steps = [
  {
    name: 'notas',
    entries: [
      { key: ana, value: eight },
      { key: bia, value: nine },
    ],
    marks: [],
  },
  {
    name: 'notas',
    entries: [
      { key: ana, value: eight },
      { key: bia, value: nine },
      { key: caio, value: seven },
    ],
    marks: [{ path: [2] }],
  },
];

const texts = (container: HTMLElement, selector: string) =>
  [...container.querySelectorAll(selector)].map((element) => element.textContent);
const rows = (container: HTMLElement) => container.querySelectorAll('.dict-row');

describe('DictDiagram', () => {
  it('draws nothing before the first step', () => {
    const { container } = render(<DictDiagram steps={steps} step={0} />);

    expect(container.querySelector('.dict-diagram')).toBeNull();
  });

  it('draws the name, then one row per key with the key cell and the value cell', () => {
    const { container } = render(<DictDiagram steps={steps} step={1} />);

    expect(container.querySelector('.dict-diagram-name')?.textContent).toBe('notas');
    expect(rows(container)).toHaveLength(2);
    expect(texts(container, '.dict-key')).toEqual(["'ana'", "'bia'"]);
    expect(texts(container, '.dict-value')).toEqual(['8', '9']);
  });

  it('changes with the step: a new key appears', () => {
    const { container } = render(<DictDiagram steps={steps} step={2} />);

    expect(rows(container)).toHaveLength(3);
  });

  it('draws the last state when no step is given', () => {
    const { container } = render(<DictDiagram steps={steps} />);

    expect(rows(container)).toHaveLength(3);
  });

  it('marks both cells of a marked row, and no other row', () => {
    const { container } = render(<DictDiagram steps={steps} step={2} />);

    const marked = [...rows(container)].map((row) =>
      [...row.querySelectorAll('.dict-cell')].map((cell) =>
        cell.classList.contains('dict-cell-marked'),
      ),
    );
    expect(marked).toEqual([
      [false, false],
      [false, false],
      [true, true],
    ]);
  });

  it('draws a list value as nested cells with their indexes, and a marked item inside it', () => {
    const lists = [
      {
        name: 'n',
        entries: [
          {
            key: ana,
            value: sequence('list', '[8, 9]', [eight, nine]),
          },
        ],
        marks: [{ path: [0, 1] }],
      },
    ];
    const { container } = render(<DictDiagram steps={lists} step={1} />);

    const valueCell = container.querySelector('.dict-value')!;
    expect(texts(valueCell as HTMLElement, '.list-cell-nested')).toEqual(['8', '9']);
    expect(texts(valueCell as HTMLElement, '.list-index')).toEqual(['0', '1']);
    expect(valueCell.querySelectorAll('.list-cell-marked')).toHaveLength(1);
    expect(valueCell.classList.contains('dict-cell-marked')).toBe(false);
    expect(container.querySelector('.dict-key')?.classList.contains('dict-cell-marked')).toBe(false);
  });

  it('draws a dictionary or a set value, and a tuple key, as the text written in the deck', () => {
    const mixed = [
      {
        name: 'd',
        entries: [
          { key: sequence('tuple', '(1, 2)', [value('int', '1'), value('int', '2')]), value: value('dict', "{'x': 1}") },
          { key: value('int', '3'), value: value('set', '{1, 2}') },
        ],
        marks: [],
      },
    ];
    const { container } = render(<DictDiagram steps={mixed} step={1} />);

    expect(texts(container, '.dict-key')).toEqual(['(1, 2)', '3']);
    expect(texts(container, '.dict-value')).toEqual(["{'x': 1}", '{1, 2}']);
  });

  it('marks only the value cell when the mark goes inside a dictionary value', () => {
    const nested = [
      {
        name: 'd',
        entries: [{ key: ana, value: value('dict', "{'x': 1}") }],
        marks: [{ path: [0, 0] }],
      },
    ];
    const { container } = render(<DictDiagram steps={nested} step={1} />);

    expect(container.querySelector('.dict-value')?.classList.contains('dict-cell-marked')).toBe(true);
    expect(container.querySelector('.dict-key')?.classList.contains('dict-cell-marked')).toBe(false);
  });

  it('starts each new cell transparent, so it can fade in', () => {
    const { container } = render(<DictDiagram steps={steps} step={1} />);

    for (const cell of container.querySelectorAll<HTMLElement>('.dict-cell')) {
      expect(Number(cell.style.opacity)).toBeLessThan(0.05); // Motion starts at 0.001
    }
  });

  it('draws an empty dictionary as its name only', () => {
    const empty = [{ name: 'vazio', entries: [], marks: [] }];
    const { container } = render(<DictDiagram steps={empty} step={1} />);

    expect(container.querySelector('.dict-diagram-name')?.textContent).toBe('vazio');
    expect(rows(container)).toHaveLength(0);
  });
});
