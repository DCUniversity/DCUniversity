// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { listExerciseDecks } from '../../../src/compiler/exercises/listExerciseDecks';

const fixture = fileURLToPath(new URL('../../test-decks/exercise-content', import.meta.url));

describe('listExerciseDecks', () => {
  it('lists every deck of the indexes with its document path, PDF path and title', () => {
    const decks = listExerciseDecks(fixture);
    expect(decks.map((deck) => deck.pdfPath)).toEqual([
      'exercises/python/basic/first/one.pdf',
      'exercises/python/basic/first/two.pdf',
    ]);
    expect(decks[0].documentPath).toBe('python/basic/first/exercises/one.md');
    expect(typeof decks[0].title).toBe('string');
    expect(decks[0].title.length).toBeGreaterThan(0);
  });
});
