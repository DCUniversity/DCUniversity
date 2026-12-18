// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readRuns } from '../../../src/compiler/deck/readRuns';
import { errorFrom, paragraphOf, position } from '../../helpers/markdown';
import { run } from '../../helpers/runs';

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

  it('rejects an image inside text, at the image', () => {
    const error = errorFrom(() => runsOf('Veja ![caixa](caixa.svg) aqui'));

    expect(error.reason).toBe(
      'Images are not allowed inside text, lists or tables. Put the image in a paragraph of its own.',
    );
    expect(position(error)).toEqual([1, 6]);
  });

  it('rejects a colon followed by a name, which starts a marked block name', () => {
    const error = errorFrom(() => runsOf('Às 12:30 vamos'));

    expect(error.reason).toBe(
      'A colon followed by a letter or number is read as a block name. Put a space after the colon, or write \\: with a backslash.',
    );
    expect(position(error)).toEqual([1, 6]);
  });

  it('reads a colon that is escaped with a backslash', () => {
    expect(runsOf('Às 12\\:30 vamos')).toEqual([run('Às 12:30 vamos')]);
  });

  it('rejects other inline content the reader does not support yet', () => {
    const error = errorFrom(() => runsOf('um  \ndois'));

    expect(error.reason).toBe('This kind of content is not supported yet (break).');
  });
});
