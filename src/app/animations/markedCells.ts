import type { Mark, PyValue } from '../../types/slide';

// A cell of a list diagram is named by the positions that lead to it: [0, 1] is the second cell
// inside the first cell, and its key is '0.1'.
export function cellKey(path: number[]): string {
  return path.join('.');
}

// What the marks of a dictionary step mark. rows: whole rows (key and value cell). values: rows
// whose value cell alone is marked (the mark goes inside a dictionary or set, drawn as text).
// cells: cells inside a list that is a value, named by cell keys that start with the row number.
export interface MarkedRows {
  rows: Set<number>;
  values: Set<number>;
  cells: Set<string>;
}

export function markedRows(
  entries: { key: PyValue; value: PyValue }[],
  marks: Mark[],
): MarkedRows {
  const marked: MarkedRows = { rows: new Set(), values: new Set(), cells: new Set() };
  for (const mark of marks) {
    const [row, ...rest] = mark.path;
    const inside = entries[row].value;
    if (rest.length === 0 && !mark.slice) {
      marked.rows.add(row);
    } else if (inside.kind === 'list' || inside.kind === 'tuple') {
      for (const key of markedCells(inside.items, [{ path: rest, slice: mark.slice }])) {
        marked.cells.add(`${row}.${key}`);
      }
    } else {
      marked.values.add(row);
    }
  }
  return marked;
}

// The cells that the marks of a step mark, as cell keys. A mark that goes inside something drawn as
// text (a dictionary or a set in a cell) marks that whole cell. A slice marks each cell it covers.
export function markedCells(items: PyValue[], marks: Mark[]): Set<string> {
  const cells = new Set<string>();
  for (const mark of marks) {
    let level = items;
    const path: number[] = [];
    let insideText = false;
    for (const index of mark.path) {
      path.push(index);
      const node = level[index];
      if (node.kind !== 'list' && node.kind !== 'tuple') {
        insideText = true;
        break;
      }
      level = node.items;
    }
    if (mark.slice && !insideText) {
      for (let at = mark.slice.from; at < mark.slice.to; at++) cells.add(cellKey([...path, at]));
    } else {
      cells.add(cellKey(path));
    }
  }
  return cells;
}
