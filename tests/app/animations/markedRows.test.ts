import { describe, expect, it } from 'vitest';
import { markedRows } from '../../../src/app/animations/markedCells';
import { sequence, value } from '../../helpers/pyValues';

const ana = value('str', "'ana'", 'ana');
const bia = value('str', "'bia'", 'bia');
const scores = sequence('list', '[8, 9, 7]', [value('int', '8'), value('int', '9'), value('int', '7')]);
const entries = [
  { key: ana, value: value('int', '8') },
  { key: bia, value: scores },
  { key: value('str', "'cid'", 'cid'), value: value('dict', "{'x': 1}") },
];

const empty = { rows: new Set<number>(), values: new Set<number>(), cells: new Set<string>() };

describe('markedRows', () => {
  it('marks nothing without marks', () => {
    expect(markedRows(entries, [])).toEqual(empty);
  });

  it('marks a whole row when the mark is a key', () => {
    expect(markedRows(entries, [{ path: [0] }])).toEqual({ ...empty, rows: new Set([0]) });
  });

  it('marks several rows, one per mark', () => {
    expect(markedRows(entries, [{ path: [0] }, { path: [2] }])).toEqual({
      ...empty,
      rows: new Set([0, 2]),
    });
  });

  it('marks the nested cell when the mark goes inside the list that is a value', () => {
    expect(markedRows(entries, [{ path: [1, 1] }])).toEqual({ ...empty, cells: new Set(['1.1']) });
  });

  it('marks the cells of a slice inside the list that is a value', () => {
    expect(markedRows(entries, [{ path: [1], slice: { from: 0, to: 2 } }])).toEqual({
      ...empty,
      cells: new Set(['1.0', '1.1']),
    });
  });

  it('marks only the value cell when the mark goes inside a dictionary value (drawn as text)', () => {
    expect(markedRows(entries, [{ path: [2, 0] }])).toEqual({ ...empty, values: new Set([2]) });
  });
});
