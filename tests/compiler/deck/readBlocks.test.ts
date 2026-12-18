// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest';
import { initHighlighter } from '../../../src/compiler/deck/highlightCode';
import { readBlock, readBody, readList, readListItem } from '../../../src/compiler/deck/readBlocks';
import { textOfLines } from '../../helpers/code';
import { errorFrom, firstNode, listOf, position, treeOf } from '../../helpers/markdown';
import { run } from '../../helpers/runs';

beforeAll(initHighlighter);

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

  it('rejects a task list item, whether checked or not', () => {
    const open = errorFrom(() => readListItem(listOf('- [ ] fazer').children[0], 'a.md', 1));
    const done = errorFrom(() => readListItem(listOf('- [x] feito').children[0], 'a.md', 1));

    expect(open.reason).toBe('A task list item ([ ] or [x]) is not allowed.');
    expect(done.reason).toBe('A task list item ([ ] or [x]) is not allowed.');
    expect(position(open)).toEqual([1, 1]);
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
  const blockFrom = (markdown: string) => readBlock(firstNode(markdown), 'a.md', markdown);

  it('reads a paragraph', () => {
    expect(blockFrom('Texto **forte**')).toEqual({
      kind: 'paragraph',
      runs: [run('Texto '), run('forte', { bold: true })],
    });
  });

  it('reads a list', () => {
    expect(blockFrom('- Um').kind).toBe('list');
  });

  it('reads a table', () => {
    expect(blockFrom('| A |\n|---|\n| 1 |').kind).toBe('table');
  });

  it('reads a paragraph that holds only an image as an image block', () => {
    const find = () => [{ path: '/x/caixa.svg', label: 'x/caixa.svg' }];
    const markdown = '![Uma caixa](caixa.svg)';

    expect(readBlock(firstNode(markdown), 'a.md', markdown, find)).toEqual({
      kind: 'image',
      alt: 'Uma caixa',
      src: '/x/caixa.svg',
    });
  });

  it('rejects an image that shares its paragraph with text, at the image', () => {
    const error = errorFrom(() => blockFrom('Texto ![caixa](caixa.svg)'));

    expect(error.reason).toContain('Images are not allowed inside text');
    expect(position(error)).toEqual([1, 7]);
  });

  it('rejects an image inside a list item', () => {
    const error = errorFrom(() => blockFrom('- ![caixa](caixa.svg)'));

    expect(error.reason).toContain('Images are not allowed inside text');
  });

  it('rejects a paragraph of two images', () => {
    const error = errorFrom(() => blockFrom('![a](a.svg)![b](b.svg)'));

    expect(error.reason).toContain('Images are not allowed inside text');
  });

  it('reads a marked block, giving it the source text', () => {
    const block = blockFrom('::::cards\n:::card\n*1*\n:::\n::::');

    expect(block).toEqual({ kind: 'cards', cards: [{ values: ['*1*'] }] });
  });

  it('rejects a quote', () => {
    const error = errorFrom(() => blockFrom('> Citação'));

    expect(error.reason).toBe('Quotes (>) are not allowed.');
  });

  it('rejects a horizontal line', () => {
    const error = errorFrom(() => blockFrom('---'));

    expect(error.reason).toBe('Horizontal lines (---) are not allowed.');
  });

  it('rejects raw HTML, including a comment', () => {
    const error = errorFrom(() => blockFrom('<!-- x -->'));

    expect(error.reason).toBe('Raw HTML, including comments, is not allowed.');
  });

  it('rejects a line that starts with two colons', () => {
    const error = errorFrom(() => blockFrom('::aviso'));

    expect(error.reason).toBe(
      'A line starting with :: is not allowed. Marked blocks open and close with three colons (:::).',
    );
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects content the reader does not support', () => {
    const error = errorFrom(() => blockFrom('[a]: https://example.com'));

    expect(error.reason).toBe('This kind of content is not supported yet (definition).');
  });
});

describe('readBody', () => {
  const python = '```python\ntotal = 0\nprint(total)\n```';
  const steps = '```steps mode=highlight\n1:\ntotal=0\n\n2:\n```';
  const bodyOf = (markdown: string) => readBody(treeOf(markdown).children, 'a.md', markdown);

  it('reads every block, in order', () => {
    const body = bodyOf('Um.\n\n- item\n\n' + python);

    expect(body.map((block) => block.kind)).toEqual(['paragraph', 'list', 'code']);
  });

  it('attaches a steps block to the python block right before it', () => {
    const body = bodyOf(python + '\n\n' + steps);

    expect(body).toHaveLength(1);
    const block = body[0];
    expect(block.kind === 'code' && textOfLines(block.lines)).toEqual(['total = 0', 'print(total)']);
    expect(block.kind === 'code' && block.steps?.mode).toBe('highlight');
    expect(block.kind === 'code' && block.steps?.steps.map((step) => step.line)).toEqual([1, 2]);
  });

  it('keeps the blocks around the python and steps blocks', () => {
    const body = bodyOf('Antes.\n\n' + python + '\n\n' + steps + '\n\nDepois.');

    expect(body.map((block) => block.kind)).toEqual(['paragraph', 'code', 'paragraph']);
  });

  it('rejects a steps block that comes first, at the steps block', () => {
    const error = errorFrom(() => bodyOf(steps));

    expect(error.reason).toBe('A steps block must come right after a python block.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a steps block with something between it and the python block', () => {
    const error = errorFrom(() => bodyOf(python + '\n\nTexto no meio.\n\n' + steps));

    expect(error.reason).toBe('A steps block must come right after a python block.');
    expect(position(error)).toEqual([8, 1]);
  });

  it('rejects a second steps block after the same python block', () => {
    const error = errorFrom(() => bodyOf(python + '\n\n' + steps + '\n\n' + steps));

    expect(error.reason).toBe('A steps block must come right after a python block.');
  });

  it('rejects a steps block after a large block', () => {
    const error = errorFrom(() => bodyOf('```large\nx = 1\n```\n\n' + steps));

    expect(error.reason).toBe('A steps block must come right after a python block.');
  });

  it('rejects a step that names a line the python block does not have', () => {
    const error = errorFrom(() =>
      bodyOf(python + '\n\n```steps mode=reveal\n1:\n\n3:\n```'),
    );

    expect(error.reason).toBe('There is no code line 3. The code has 2 lines.');
  });
});
