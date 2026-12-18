// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { errorAt, notSupportedYet, textOf } from '../../../src/compiler/deck/nodeHelpers';
import { firstNode, position, treeOf } from '../../helpers/markdown';

describe('textOf', () => {
  it('returns the text of a paragraph without formatting marks', () => {
    expect(textOf(firstNode('Olá **mundo** e `código`'))).toBe('Olá mundo e código');
  });

  it('returns the text of a heading without the # marks', () => {
    expect(textOf(firstNode('# Título'))).toBe('Título');
  });
});

describe('errorAt', () => {
  it('puts the line and column of the node in the error', () => {
    const node = treeOf('# Título\n\nTexto').children[1];

    const error = errorAt('a.md', node, 'Reason.');

    expect([error.file, error.line, error.column, error.reason]).toEqual([
      'a.md',
      3,
      1,
      'Reason.',
    ]);
  });

  it('falls back to line 1, column 1 for a node without a position', () => {
    const error = errorAt('a.md', { type: 'thematicBreak' }, 'Reason.');

    expect(position(error)).toEqual([1, 1]);
  });
});

describe('notSupportedYet', () => {
  it('names the kind of content, at the node', () => {
    const node = treeOf('# Título\n\n[a]: https://example.com').children[1];

    const error = notSupportedYet('a.md', node);

    expect(error.reason).toBe('This kind of content is not supported yet (definition).');
    expect(position(error)).toEqual([3, 1]);
  });
});
