import { describe, expect, it } from 'vitest';
import { cellKey, markedCells } from '../../../src/app/animations/markedCells';
import { sequence, value } from '../../helpers/pyValues';

const one = value('int', '1');
const two = value('int', '2');
const three = value('int', '3');
const flat = [one, two, three];
const nested = [sequence('list', '[1, 2]', [one, two]), sequence('tuple', '(3,)', [three])];

describe('cellKey', () => {
  it('joins the positions with dots', () => {
    expect(cellKey([])).toBe('');
    expect(cellKey([2])).toBe('2');
    expect(cellKey([0, 1, 4])).toBe('0.1.4');
  });
});

describe('markedCells', () => {
  it('marks nothing without marks', () => {
    expect(markedCells(flat, [])).toEqual(new Set());
  });

  it('marks the cell at a position', () => {
    expect(markedCells(flat, [{ path: [1] }])).toEqual(new Set(['1']));
  });

  it('marks several cells, one per mark', () => {
    expect(markedCells(flat, [{ path: [0] }, { path: [2] }])).toEqual(new Set(['0', '2']));
  });

  it('marks every cell of a slice (from up to but not including to)', () => {
    expect(markedCells(flat, [{ path: [], slice: { from: 0, to: 2 } }])).toEqual(
      new Set(['0', '1']),
    );
  });

  it('marks the cell inside a nested list or tuple', () => {
    expect(markedCells(nested, [{ path: [0, 1] }])).toEqual(new Set(['0.1']));
    expect(markedCells(nested, [{ path: [1, 0] }])).toEqual(new Set(['1.0']));
  });

  it('marks the whole nested list when the mark stops at it', () => {
    expect(markedCells(nested, [{ path: [0] }])).toEqual(new Set(['0']));
  });

  it('marks the cells of a slice inside a nested list', () => {
    expect(markedCells(nested, [{ path: [0], slice: { from: 0, to: 2 } }])).toEqual(
      new Set(['0.0', '0.1']),
    );
  });

  it('marks the whole cell when the mark goes into a dictionary, which is drawn as text', () => {
    const withDict = [value('dict', "{'a': 1}")];

    expect(markedCells(withDict, [{ path: [0, 0] }])).toEqual(new Set(['0']));
  });

  it('marks the same cell once when two marks point at it', () => {
    expect(markedCells(flat, [{ path: [1] }, { path: [1] }])).toEqual(new Set(['1']));
  });
});
