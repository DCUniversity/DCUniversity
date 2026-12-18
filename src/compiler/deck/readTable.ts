import type { Table } from 'mdast';
import type { Block } from '../../types/slide';
import { readRuns } from './readRuns.ts';

// A table: its header row and its other rows, each cell read as runs.
// The alignment marks are ignored: cells are always left-aligned.
export function readTable(table: Table, file: string): Extract<Block, { kind: 'table' }> {
  const [header, ...rows] = table.children.map((row) =>
    row.children.map((cell) => readRuns(cell.children, file)),
  );
  return { kind: 'table', header, rows };
}
