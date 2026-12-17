// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readBlock, readList, readListItem, readRuns } from '../../src/compiler/readBlocks';
import { errorFrom, firstNode, listOf, paragraphOf, position } from '../helpers/markdown';
import { run } from '../helpers/runs';

describe('readRuns', () => {
  const runsOf = (markdown: string) => readRuns(paragraphOf(markdown).children, 'a.md');

  it('reads plain text', () => {
    expect(runsOf('Olá mundo')).toEqual([run('Olá mundo')]);
  });

  it('reads bold', () => {
    expect(runsOf('**negrito**')).toEqual([run('negrito', { bold: true })]);
  });

  it('reads italics written with * or with _', () => {
    expect(runsOf('*itálico*')).toEqual([run('itálico', { italic: true })]);
    expect(runsOf('_itálico_')).toEqual([run('itálico', { italic: true })]);
  });

  it('reads inline code', () => {
    expect(runsOf('`x = 1`')).toEqual([run('x = 1', { code: true })]);
  });

  it('reads bold and italic on the same words', () => {
    expect(runsOf('***os dois***')).toEqual([run('os dois', { bold: true, italic: true })]);
  });

  it('keeps the formatting of nested words', () => {
    expect(runsOf('**muito *importante***')).toEqual([
      run('muito ', { bold: true }),
      run('importante', { bold: true, italic: true }),
    ]);
  });

  it('reads code inside bold', () => {
    expect(runsOf('**`x`**')).toEqual([run('x', { bold: true, code: true })]);
  });

  it('rejects a link, at the link', () => {
    const error = errorFrom(() => runsOf('Veja [o site](https://example.com) já'));

    expect(error.reason).toBe(
      'Links are not allowed. Only bold, italics and inline code can be used.',
    );
    expect(position(error)).toEqual([1, 6]);
  });

  it('rejects inline HTML, at the tag', () => {
    const error = errorFrom(() => runsOf('Texto <b>x</b>'));

    expect(error.reason).toBe('Raw HTML is not allowed.');
    expect(position(error)).toEqual([1, 7]);
  });

  it('rejects other inline content the reader does not support yet', () => {
    const error = errorFrom(() => runsOf('um  \ndois'));

    expect(error.reason).toBe('This kind of content is not supported yet (break).');
  });
});

describe('readListItem', () => {
  it('reads the text of an item', () => {
    const item = listOf('- Um').children[0];

    expect(readListItem(item, 'a.md', 1)).toEqual({ runs: [run('Um')], children: [] });
  });

  it('reads the sub-items of an item', () => {
    const item = listOf('- Um\n  - Dois\n  - Três').children[0];

    const read = readListItem(item, 'a.md', 1);

    expect(read.runs).toEqual([run('Um')]);
    expect(read.children.map((child) => child.runs)).toEqual([[run('Dois')], [run('Três')]]);
  });

  it('rejects a sub-list that would be a third level', () => {
    const item = listOf('- Um\n  - Dois').children[0];

    const error = errorFrom(() => readListItem(item, 'a.md', 2));

    expect(error.reason).toBe('A list can have at most two levels.');
    expect(position(error)).toEqual([2, 3]);
  });

  it('rejects a second paragraph inside an item', () => {
    const item = listOf('- Um\n\n  Dois').children[0];

    const error = errorFrom(() => readListItem(item, 'a.md', 1));

    expect(error.reason).toBe('A list item can hold only its text and one sub-list.');
    expect(position(error)).toEqual([3, 3]);
  });

  it('rejects two sub-lists inside an item', () => {
    const item = listOf('- Um\n  - a\n\n  1. b').children[0];

    const error = errorFrom(() => readListItem(item, 'a.md', 1));

    expect(error.reason).toBe('A list item can hold only its text and one sub-list.');
    expect(position(error)).toEqual([4, 3]);
  });

  it('rejects an item with no text', () => {
    const item = listOf('-').children[0];

    const error = errorFrom(() => readListItem(item, 'a.md', 1));

    expect(error.reason).toBe('A list item must have text.');
    expect(position(error)).toEqual([1, 1]);
  });
});

describe('readList', () => {
  it('reads an unordered list', () => {
    const list = readList(listOf('- Um\n- Dois'), 'a.md');

    expect(list.ordered).toBe(false);
    expect(list.items.map((item) => item.runs)).toEqual([[run('Um')], [run('Dois')]]);
  });

  it('reads an ordered list', () => {
    const list = readList(listOf('1. Um\n2. Dois'), 'a.md');

    expect(list.ordered).toBe(true);
    expect(list.items).toHaveLength(2);
  });

  it('reads an ordered list with sub-items', () => {
    const list = readList(listOf('1. Um\n   1. Filho um\n   2. Filho dois\n2. Dois'), 'a.md');

    expect(list.ordered).toBe(true);
    expect(list.items).toHaveLength(2);
    expect(list.items[0].children.map((child) => child.runs)).toEqual([
      [run('Filho um')],
      [run('Filho dois')],
    ]);
    expect(list.items[1].children).toEqual([]);
  });

  it('reads the same list whatever number the first item has', () => {
    expect(readList(listOf('3. Três\n4. Quatro'), 'a.md')).toEqual(
      readList(listOf('1. Três\n2. Quatro'), 'a.md'),
    );
  });

  it('reads a list with sub-items', () => {
    const list = readList(listOf('- Um\n  - Filho'), 'a.md');

    expect(list.items[0].children[0].runs).toEqual([run('Filho')]);
  });

  it('rejects a list at the third level', () => {
    const error = errorFrom(() => readList(listOf('- a'), 'a.md', 3));

    expect(error.reason).toBe('A list can have at most two levels.');
  });
});

describe('readBlock', () => {
  it('reads a paragraph', () => {
    expect(readBlock(firstNode('Texto **forte**'), 'a.md')).toEqual({
      kind: 'paragraph',
      runs: [run('Texto '), run('forte', { bold: true })],
    });
  });

  it('reads a list', () => {
    const block = readBlock(firstNode('- Um'), 'a.md');

    expect(block.kind).toBe('list');
  });

  it('rejects a quote', () => {
    const error = errorFrom(() => readBlock(firstNode('> Citação'), 'a.md'));

    expect(error.reason).toBe('Quotes (>) are not allowed.');
  });

  it('rejects a horizontal line', () => {
    const error = errorFrom(() => readBlock(firstNode('---'), 'a.md'));

    expect(error.reason).toBe('Horizontal lines (---) are not allowed.');
  });

  it('rejects raw HTML, including a comment', () => {
    const error = errorFrom(() => readBlock(firstNode('<!-- x -->'), 'a.md'));

    expect(error.reason).toBe('Raw HTML, including comments, is not allowed.');
  });

  it('rejects content the reader does not support', () => {
    const error = errorFrom(() => readBlock(firstNode('[a]: https://example.com'), 'a.md'));

    expect(error.reason).toBe('This kind of content is not supported yet (definition).');
  });
});
