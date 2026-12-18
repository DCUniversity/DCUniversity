import { describe, expect, it } from 'vitest';
import {
  findDeck,
  firstDeckAddress,
  formatAddress,
  parseAddress,
} from '../../../src/app/navigation/address';
import type { Content, DeckEntry } from '../../../src/types/content';

const path = { subject: 'python', level: 'basic', group: 'variables', deck: 'types' };

describe('formatAddress', () => {
  it('writes the deck path after #/', () => {
    expect(formatAddress(path)).toBe('#/python/basic/variables/types');
  });

  it('adds the slide number', () => {
    expect(formatAddress(path, 7)).toBe('#/python/basic/variables/types/7');
  });

  it('leaves the number out for the cover (0) and for a number below 1', () => {
    expect(formatAddress(path, 0)).toBe('#/python/basic/variables/types');
    expect(formatAddress(path, -1)).toBe('#/python/basic/variables/types');
  });

  it('writes special characters in a form that survives the address', () => {
    expect(formatAddress({ ...path, deck: 'a b' })).toBe('#/python/basic/variables/a%20b');
  });
});

describe('parseAddress', () => {
  it('reads a deck address without a slide', () => {
    expect(parseAddress('#/python/basic/variables/types')).toEqual(path);
  });

  it('reads a slide number', () => {
    expect(parseAddress('#/python/basic/variables/types/7')).toEqual({ ...path, slide: 7 });
  });

  it('reads what formatAddress writes, special characters included', () => {
    const odd = { ...path, deck: 'a b/ç' };

    expect(parseAddress(formatAddress(odd, 3))).toEqual({ ...odd, slide: 3 });
  });

  it('accepts a missing # and a closing slash', () => {
    expect(parseAddress('/python/basic/variables/types/')).toEqual(path);
  });

  it.each([
    ['empty', ''],
    ['only #', '#'],
    ['only #/', '#/'],
    ['too few parts', '#/python/basic/variables'],
    ['too many parts', '#/python/basic/variables/types/7/8'],
    ['empty part', '#/python//variables/types'],
    ['zero slide', '#/python/basic/variables/types/0'],
    ['negative slide', '#/python/basic/variables/types/-2'],
    ['fraction slide', '#/python/basic/variables/types/2.5'],
    ['text slide', '#/python/basic/variables/types/abc'],
    ['slide with a sign', '#/python/basic/variables/types/+3'],
    ['broken percent code', '#/python/basic/variables/%E0%A4%A/3'],
  ])('is undefined for %s', (_name, hash) => {
    expect(parseAddress(hash)).toBeUndefined();
  });
});

const deckEntry = (file: string, title: string): DeckEntry => ({
  id: file,
  file,
  title,
  authors: 'DCU',
  summary: ['x'],
  slides: [],
});

const content: Content = {
  subjects: [
    {
      folder: 'python',
      title: 'Python',
      levels: [
        {
          folder: 'basic',
          title: 'Básico',
          groups: [
            {
              folder: 'variables',
              title: 'Variáveis',
              decks: [deckEntry('types', 'Tipos'), deckEntry('names', 'Nomes')],
            },
            { folder: 'loops', title: 'Laços', decks: [deckEntry('for', 'For')] },
          ],
        },
      ],
    },
  ],
};

describe('findDeck', () => {
  it('finds the deck, its path and the slide of the address', () => {
    const found = findDeck(content, { ...path, slide: 4 });

    expect(found?.deck.file).toBe('types');
    expect(found?.path).toEqual(path);
    expect(found?.slide).toBe(4);
  });

  it('has no slide when the address has none', () => {
    expect(findDeck(content, path)?.slide).toBeUndefined();
  });

  it('gives the next deck of the same group, with its address', () => {
    expect(findDeck(content, path)?.next).toEqual({
      title: 'Nomes',
      href: '#/python/basic/variables/names',
    });
  });

  it('gives no next deck for the last deck of a group, even when other groups follow', () => {
    expect(findDeck(content, { ...path, deck: 'names' })?.next).toBeUndefined();
  });

  it('is undefined when any part of the path is not in the content', () => {
    expect(findDeck(content, { ...path, subject: 'math' })).toBeUndefined();
    expect(findDeck(content, { ...path, level: 'advanced' })).toBeUndefined();
    expect(findDeck(content, { ...path, group: 'classes' })).toBeUndefined();
    expect(findDeck(content, { ...path, deck: 'missing' })).toBeUndefined();
  });

  it('does not find a deck of another group by its file name', () => {
    expect(findDeck(content, { ...path, deck: 'for' })).toBeUndefined();
  });
});

describe('firstDeckAddress', () => {
  it('is the address of the first deck of the first group', () => {
    expect(firstDeckAddress(content)).toBe('#/python/basic/variables/types');
  });

  it('skips empty subjects, levels and groups', () => {
    const sparse: Content = {
      subjects: [
        { folder: 'empty', title: 'E', levels: [] },
        {
          folder: 'm',
          title: 'M',
          levels: [
            { folder: 'l', title: 'L', groups: [{ folder: 'g', title: 'G', decks: [] }] },
            {
              folder: 'l2',
              title: 'L2',
              groups: [{ folder: 'g2', title: 'G2', decks: [deckEntry('d', 'D')] }],
            },
          ],
        },
      ],
    };

    expect(firstDeckAddress(sparse)).toBe('#/m/l2/g2/d');
  });

  it('is undefined when there is no deck at all', () => {
    expect(firstDeckAddress({ subjects: [] })).toBeUndefined();
  });
});
