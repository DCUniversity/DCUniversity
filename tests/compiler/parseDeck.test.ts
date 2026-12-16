// @vitest-environment node
import type { Heading, Root, RootContent } from 'mdast';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { describe, expect, it } from 'vitest';
import { DeckError } from '../../src/compiler/DeckError';
import {
  buildSlide,
  checkDeckStart,
  errorAt,
  parseDeck,
  readTitle,
  textOf,
} from '../../src/compiler/parseDeck';
import { readTestDeck as read } from '../helpers/testDecks';

const treeOf = (markdown: string): Root => unified().use(remarkParse).parse(markdown);
const firstNode = (markdown: string): RootContent => treeOf(markdown).children[0];

function errorFrom(run: () => unknown): DeckError {
  try {
    run();
  } catch (error) {
    if (error instanceof DeckError) return error;
    throw error;
  }
  throw new Error('The function was expected to throw a DeckError');
}

function errorOf(path: string): DeckError {
  return errorFrom(() => parseDeck(read(path), path));
}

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

    expect([error.line, error.column]).toEqual([1, 1]);
  });
});

describe('checkDeckStart', () => {
  it('accepts a deck that starts with a level 1 heading', () => {
    expect(() => checkDeckStart(treeOf('# Título'), 'a.md')).not.toThrow();
  });

  it('rejects an empty deck', () => {
    const error = errorFrom(() => checkDeckStart(treeOf(''), 'a.md'));

    expect(error.reason).toBe('A deck must contain at least one slide.');
    expect([error.line, error.column]).toEqual([1, 1]);
  });

  it('rejects anything before the first level 1 heading', () => {
    const error = errorFrom(() => checkDeckStart(treeOf('Texto\n\n# Título'), 'a.md'));

    expect(error.reason).toBe(
      'A deck must start with a level 1 heading (#). Nothing may come before it.',
    );
  });

  it('rejects a level 2 heading as the first thing', () => {
    const error = errorFrom(() => checkDeckStart(treeOf('## Título'), 'a.md'));

    expect(error.reason).toBe(
      'A deck must start with a level 1 heading (#). Nothing may come before it.',
    );
  });
});

describe('readTitle', () => {
  it('returns the text of a level 1 heading', () => {
    expect(readTitle(firstNode('# Título') as Heading, 'a.md')).toBe('Título');
  });

  it('returns the title without formatting marks', () => {
    expect(readTitle(firstNode('# **Muito** título') as Heading, 'a.md')).toBe('Muito título');
  });

  it('rejects headings of level 2 and below', () => {
    const error = errorFrom(() => readTitle(firstNode('## Título') as Heading, 'a.md'));

    expect(error.reason).toBe(
      'Headings of level 2 and below are not allowed inside a slide. Split the slide.',
    );
  });

  it('rejects an empty title', () => {
    const error = errorFrom(() => readTitle(firstNode('#') as Heading, 'a.md'));

    expect(error.reason).toBe('A slide must have a title.');
  });
});

describe('buildSlide', () => {
  it('makes a section slide when there is no paragraph', () => {
    expect(buildSlide('Seção', [])).toEqual({ kind: 'section', title: 'Seção' });
  });

  it('uses the first paragraph as the description', () => {
    expect(buildSlide('Título', ['Descrição.'])).toEqual({
      kind: 'normal',
      title: 'Título',
      description: 'Descrição.',
      paragraphs: [],
    });
  });

  it('keeps the other paragraphs, in order', () => {
    expect(buildSlide('Título', ['Descrição.', 'Um.', 'Dois.'])).toEqual({
      kind: 'normal',
      title: 'Título',
      description: 'Descrição.',
      paragraphs: ['Um.', 'Dois.'],
    });
  });
});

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
