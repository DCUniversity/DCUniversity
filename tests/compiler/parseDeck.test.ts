// @vitest-environment node
import type { Heading } from 'mdast';
import { describe, expect, it } from 'vitest';
import type { DeckError } from '../../src/compiler/DeckError';
import { buildSlide, checkDeckStart, parseDeck, readTitle } from '../../src/compiler/parseDeck';
import { readTestDeck as read } from '../helpers/testDecks';
import { errorFrom, firstNode, position, treeOf } from '../helpers/markdown';
import { run } from '../helpers/runs';

function errorOf(path: string): DeckError {
  return errorFrom(() => parseDeck(read(path), path));
}

describe('checkDeckStart', () => {
  it('accepts a deck that starts with a level 1 heading', () => {
    expect(() => checkDeckStart(treeOf('# Título'), 'a.md')).not.toThrow();
  });

  it('rejects an empty deck', () => {
    const error = errorFrom(() => checkDeckStart(treeOf(''), 'a.md'));

    expect(error.reason).toBe('A deck must contain at least one slide.');
    expect(position(error)).toEqual([1, 1]);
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
  const paragraph = (text: string) => ({ kind: 'paragraph' as const, runs: [run(text)] });
  const list = { kind: 'list' as const, ordered: false, items: [] };

  it('makes a section slide when there is no body', () => {
    expect(buildSlide('Seção', [])).toEqual({ kind: 'section', title: 'Seção' });
  });

  it('uses the first paragraph as the description', () => {
    expect(buildSlide('Título', [paragraph('Descrição.')])).toEqual({
      kind: 'normal',
      title: 'Título',
      description: [run('Descrição.')],
      body: [],
    });
  });

  it('keeps the other blocks, in order, as the body', () => {
    const slide = buildSlide('Título', [paragraph('Descrição.'), paragraph('Um.'), list]);

    expect(slide).toEqual({
      kind: 'normal',
      title: 'Título',
      description: [run('Descrição.')],
      body: [paragraph('Um.'), list],
    });
  });

  it('has no description when the first block is a list', () => {
    expect(buildSlide('Título', [list, paragraph('Depois.')])).toEqual({
      kind: 'normal',
      title: 'Título',
      body: [list, paragraph('Depois.')],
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
        description: [run('Variáveis guardam valores.')],
        body: [{ kind: 'paragraph', runs: [run('Segundo parágrafo.')] }],
      },
      { kind: 'section', title: 'Seção' },
      {
        kind: 'normal',
        title: 'Outro',
        description: [run('Só a descrição.')],
        body: [],
      },
    ]);
  });

  it('reads bold, italics and code inside text', () => {
    const deck = parseDeck(read('valid/inline.md'), 'valid/inline.md');

    expect(deck.slides).toEqual([
      {
        kind: 'normal',
        title: 'Texto',
        description: [
          run('Uma frase com '),
          run('negrito', { bold: true }),
          run(', '),
          run('itálico', { italic: true }),
          run(', '),
          run('outro itálico', { italic: true }),
          run(', '),
          run('código', { code: true }),
          run(' e '),
          run('os dois', { bold: true, italic: true }),
          run('.'),
        ],
        body: [],
      },
    ]);
  });

  it('reads lists, with sub-items, after the description', () => {
    const deck = parseDeck(read('valid/lists.md'), 'valid/lists.md');

    const slide = deck.slides[0];
    expect(slide.kind === 'normal' && slide.description).toEqual([run('Descrição.')]);
    expect(slide.kind === 'normal' && slide.body).toEqual([
      {
        kind: 'list',
        ordered: false,
        items: [
          { runs: [run('Primeiro')], children: [] },
          {
            runs: [run('Segundo')],
            children: [
              { runs: [run('Filho um')], children: [] },
              { runs: [run('Filho dois')], children: [] },
            ],
          },
        ],
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { runs: [run('Um')], children: [] },
          { runs: [run('Dois')], children: [] },
        ],
      },
    ]);
  });

  it('rejects a slide with an empty title, naming the position', () => {
    const error = errorOf('broken/empty-title.md');

    expect(error.reason).toBe('A slide must have a title.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects text before the first level 1 heading', () => {
    const error = errorOf('broken/before-first-heading.md');

    expect(error.reason).toBe(
      'A deck must start with a level 1 heading (#). Nothing may come before it.',
    );
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects headings of level 2 and below', () => {
    const error = errorOf('broken/level-two-heading.md');

    expect(error.reason).toBe(
      'Headings of level 2 and below are not allowed inside a slide. Split the slide.',
    );
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects content the reader does not support', () => {
    const error = errorOf('broken/unsupported-content.md');

    expect(error.reason).toBe('This kind of content is not supported yet (definition).');
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects a deck with no slide', () => {
    const error = errorOf('broken/empty.md');

    expect(error.reason).toBe('A deck must contain at least one slide.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a link, at the link', () => {
    const error = errorOf('broken/link.md');

    expect(error.reason).toBe(
      'Links are not allowed. Only bold, italics and inline code can be used.',
    );
    expect(position(error)).toEqual([3, 6]);
  });

  it('rejects a quote', () => {
    const error = errorOf('broken/quote.md');

    expect(error.reason).toBe('Quotes (>) are not allowed.');
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects a horizontal line', () => {
    const error = errorOf('broken/thematic-break.md');

    expect(error.reason).toBe('Horizontal lines (---) are not allowed.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects an HTML comment', () => {
    const error = errorOf('broken/html.md');

    expect(error.reason).toBe('Raw HTML, including comments, is not allowed.');
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects HTML inside a paragraph', () => {
    const error = errorOf('broken/inline-html.md');

    expect(error.reason).toBe('Raw HTML is not allowed.');
    expect(position(error)).toEqual([3, 7]);
  });

  it('rejects a list with three levels, at the third', () => {
    const error = errorOf('broken/list-too-deep.md');

    expect(error.reason).toBe('A list can have at most two levels.');
    expect(position(error)).toEqual([5, 5]);
  });

  it('rejects a second paragraph inside a list item', () => {
    const error = errorOf('broken/list-item-extra-block.md');

    expect(error.reason).toBe('A list item can hold only its text and one sub-list.');
    expect(position(error)).toEqual([5, 3]);
  });
});
