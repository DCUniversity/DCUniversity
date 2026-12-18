import type { Mark, PyValue } from '../../types/slide';

// A cell of a list diagram is named by the positions that lead to it: [0, 1] is the second cell
// inside the first cell, and its key is '0.1'.
export function cellKey(path: number[]): string {
  return path.join('.');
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
