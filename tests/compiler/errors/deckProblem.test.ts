// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { ContentError } from '../../../src/compiler/errors/ContentError';
import { DeckError } from '../../../src/compiler/errors/DeckError';
import { toProblem } from '../../../src/compiler/errors/deckProblem';

describe('toProblem', () => {
  it('keeps the file, line, column and reason of a deck error', () => {
    expect(toProblem(new DeckError('a/b.md', 3, 7, 'Bad.'))).toEqual({
      file: 'a/b.md',
      line: 3,
      column: 7,
      reason: 'Bad.',
    });
  });

  it('keeps only the file and the reason of a content error, with no line or column', () => {
    const problem = toProblem(new ContentError('a/b.md', 'Missing.'));

    expect(problem).toEqual({ file: 'a/b.md', reason: 'Missing.' });
    expect(problem && 'line' in problem).toBe(false);
  });

  it('is undefined for any other error, so it is never hidden', () => {
    expect(toProblem(new Error('Boom'))).toBeUndefined();
    expect(toProblem(new TypeError('Boom'))).toBeUndefined();
  });

  it('is undefined for something that is not an error', () => {
    expect(toProblem('text')).toBeUndefined();
    expect(toProblem(undefined)).toBeUndefined();
    expect(toProblem({ file: 'a', reason: 'b' })).toBeUndefined();
  });
});
