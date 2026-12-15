// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DeckError } from '../../src/compiler/DeckError';
import { parseDeck } from '../../src/compiler/parseDeck';

const read = (path: string) =>
  readFileSync(new URL(`../test-decks/${path}`, import.meta.url), 'utf8');

function errorOf(path: string): DeckError {
  try {
    parseDeck(read(path), path);
  } catch (error) {
    if (error instanceof DeckError) return error;
    throw error;
  }
  throw new Error(`${path} was expected to fail`);
}

describe('parseDeck', () => {
  it('reads sections and normal slides', () => {
    const deck = parseDeck(read('valid/basic.md'), 'valid/basic.md');

    expect(deck.slides).toEqual([
      {
        kind: 'normal',
        title: 'Variáveis',
        description: 'Variáveis guardam valores.',
        paragraphs: ['Segundo parágrafo.'],
      },
      { kind: 'section', title: 'Seção' },
      {
        kind: 'normal',
        title: 'Outro',
        description: 'Só a descrição.',
        paragraphs: [],
      },
    ]);
  });

  it('rejects a slide with an empty title, naming the position', () => {
    const error = errorOf('broken/empty-title.md');

    expect(error.reason).toBe('A slide must have a title.');
    expect([error.line, error.column]).toEqual([1, 1]);
  });

  it('rejects text before the first level 1 heading', () => {
    const error = errorOf('broken/before-first-heading.md');

    expect(error.reason).toBe(
      'A deck must start with a level 1 heading (#). Nothing may come before it.',
    );
    expect([error.line, error.column]).toEqual([1, 1]);
  });

  it('rejects headings of level 2 and below', () => {
    const error = errorOf('broken/level-two-heading.md');

    expect(error.reason).toBe(
      'Headings of level 2 and below are not allowed inside a slide. Split the slide.',
    );
    expect([error.line, error.column]).toEqual([3, 1]);
  });

  it('rejects content the reader does not support yet', () => {
    const error = errorOf('broken/unsupported-content.md');

    expect(error.reason).toBe('This kind of content is not supported yet (list).');
    expect([error.line, error.column]).toEqual([3, 1]);
  });

  it('rejects a deck with no slide', () => {
    const error = errorOf('broken/empty.md');

    expect(error.reason).toBe('A deck must contain at least one slide.');
    expect([error.line, error.column]).toEqual([1, 1]);
  });
});
