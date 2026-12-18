// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { DeckError } from '../../../src/compiler/errors/DeckError';

describe('DeckError', () => {
  it('puts file, line, column and reason in the message', () => {
    const error = new DeckError('python/basic/types.md', 3, 5, 'Something is wrong.');

    expect(error.message).toBe('python/basic/types.md:3:5: Something is wrong.');
  });

  it('keeps each part available separately', () => {
    const error = new DeckError('a.md', 7, 2, 'Reason.');

    expect([error.file, error.line, error.column, error.reason]).toEqual([
      'a.md', 7, 2, 'Reason.',
    ]);
  });

  it('is a normal Error, so it can be caught and reported', () => {
    expect(new DeckError('a.md', 1, 1, 'Reason.')).toBeInstanceOf(Error);
  });
});
