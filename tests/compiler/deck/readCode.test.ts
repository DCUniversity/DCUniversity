// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest';
import { initHighlighter } from '../../../src/compiler/deck/highlightCode';
import { readCodeBlock, readLarge, readPython } from '../../../src/compiler/deck/readCode';
import { textOfLines } from '../../helpers/code';
import { codeOf, errorFrom, position } from '../../helpers/markdown';

beforeAll(initHighlighter);

const fence = (lang: string, code: string) => '```' + lang + '\n' + code + '\n```';

describe('readPython', () => {
  const pythonOf = (code: string, lang = 'python') => readPython(codeOf(fence(lang, code)), 'a.md');

  it('reads the code as colored lines, in order', () => {
    const block = pythonOf('total = 0\nprint(total)');

    expect(block.kind).toBe('code');
    expect(textOfLines(block.lines)).toEqual(['total = 0', 'print(total)']);
    expect(block.steps).toBeUndefined();
  });

  it('keeps blank lines and indentation', () => {
    const block = pythonOf('if x:\n\n    y = 1');

    expect(textOfLines(block.lines)).toEqual(['if x:', '', '    y = 1']);
  });

  it('rejects an empty block, at the block', () => {
    const error = errorFrom(() => pythonOf(''));

    expect(error.reason).toBe('A python block cannot be empty.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects any setting after the name', () => {
    const error = errorFrom(() => readPython(codeOf('```python numbers\nx = 1\n```'), 'a.md'));

    expect(error.reason).toBe('A python block has no settings. Remove "numbers".');
    expect(position(error)).toEqual([1, 1]);
  });
});

describe('readLarge', () => {
  const largeOf = (code: string) => readLarge(codeOf(fence('large', code)), 'a.md');

  it('reads one line', () => {
    const block = largeOf("legume_top = 'Abóbora'");

    expect(block.kind).toBe('large');
    expect(textOfLines(block.lines)).toEqual(["legume_top = 'Abóbora'"]);
  });

  it('reads three lines, the most it can hold', () => {
    expect(largeOf('a = 1\nb = 2\nc = 3').lines).toHaveLength(3);
  });

  it('rejects four lines, at the block', () => {
    const error = errorFrom(() => largeOf('a = 1\nb = 2\nc = 3\nd = 4'));

    expect(error.reason).toBe('A large block holds one to three lines of code.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects an empty block', () => {
    const error = errorFrom(() => largeOf(''));

    expect(error.reason).toBe('A large block holds one to three lines of code.');
  });

  it('rejects any setting after the name', () => {
    const error = errorFrom(() => readLarge(codeOf('```large big\nx = 1\n```'), 'a.md'));

    expect(error.reason).toBe('A large block has no settings. Remove "big".');
  });
});

describe('readCodeBlock', () => {
  const blockOf = (markdown: string) => readCodeBlock(codeOf(markdown), 'a.md');

  it('reads a python block as code', () => {
    expect(blockOf(fence('python', 'x = 1')).kind).toBe('code');
  });

  it('reads a large block as large code', () => {
    expect(blockOf(fence('large', 'x = 1')).kind).toBe('large');
  });

  it('rejects a block with no language, at the block', () => {
    const error = errorFrom(() => blockOf('```\nx = 1\n```'));

    expect(error.reason).toBe(
      'A code block must be marked python (```python). This block has no language.',
    );
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects an indented code block, which has no language', () => {
    const error = errorFrom(() => blockOf('    x = 1'));

    expect(error.reason).toContain('has no language');
  });

  it('rejects another language', () => {
    const error = errorFrom(() => blockOf(fence('ruby', 'x = 1')));

    expect(error.reason).toBe('A code block must be marked python. "ruby" is not allowed.');
  });

  it('rejects a steps block that does not follow a python block', () => {
    const error = errorFrom(() => blockOf(fence('steps mode=highlight', '1:')));

    expect(error.reason).toBe('A steps block must come right after a python block.');
  });

  it.each([
    ['variables', 'a=1', 'variables'],
    ['list', 'a=[1]', 'listDiagram'],
    ['dict', 'a={}', 'dict'],
    ['stack', 'main:', 'stack'],
  ])('reads the %s block as an animation', (name, content, kind) => {
    expect(blockOf(fence(name, content)).kind).toBe(kind);
  });

  it('passes the errors of an animation block on', () => {
    const error = errorFrom(() => blockOf(fence('variables', 'a')));

    expect(error.reason).toContain('A variable must be written name=value');
  });
});
