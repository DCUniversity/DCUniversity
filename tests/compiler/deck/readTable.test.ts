// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readTable } from '../../../src/compiler/deck/readTable';
import { errorFrom, position, tableOf } from '../../helpers/markdown';
import { run } from '../../helpers/runs';

describe('readTable', () => {
  it('reads the header row and the other rows, in order', () => {
    const table = readTable(tableOf('| A | B |\n|---|---|\n| 1 | 2 |\n| 3 | 4 |'), 'a.md');

    expect(table.kind).toBe('table');
    expect(table.header).toEqual([[run('A')], [run('B')]]);
    expect(table.rows).toEqual([
      [[run('1')], [run('2')]],
      [[run('3')], [run('4')]],
    ]);
  });

  it('reads a table that has only a header', () => {
    const table = readTable(tableOf('| A | B |\n|---|---|'), 'a.md');

    expect(table.header).toHaveLength(2);
    expect(table.rows).toEqual([]);
  });

  it('reads bold, italics and code inside cells', () => {
    const table = readTable(tableOf('| A |\n|---|\n| **x** *y* `z` |'), 'a.md');

    expect(table.rows[0][0]).toEqual([
      run('x', { bold: true }),
      run(' '),
      run('y', { italic: true }),
      run(' '),
      run('z', { code: true }),
    ]);
  });

  it('ignores the alignment marks: every cell is just its text', () => {
    const aligned = readTable(tableOf('| A | B |\n|:--|--:|\n| 1 | 2 |'), 'a.md');
    const plain = readTable(tableOf('| A | B |\n|---|---|\n| 1 | 2 |'), 'a.md');

    expect(aligned).toEqual(plain);
  });

  it('rejects a link inside a cell, at the link', () => {
    const error = errorFrom(() =>
      readTable(tableOf('| A |\n|---|\n| [x](https://a.com) |'), 'a.md'),
    );

    expect(error.reason).toBe(
      'Links are not allowed. Only bold, italics and inline code can be used.',
    );
    expect(position(error)).toEqual([3, 3]);
  });
});
