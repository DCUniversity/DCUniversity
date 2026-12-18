// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  checkDeckFields,
  checkSubjectIndex,
  checkUniqueIds,
} from '../../../src/compiler/content/checkIndex';
import { readJson } from '../../../src/compiler/content/loadContent';
import type { Content, DeckEntry, DeckIndex, Subject, SubjectIndex } from '../../../src/types/content';
import { contentErrorFrom } from '../../helpers/contentErrors';
import { testDeckPath as root } from '../../helpers/testDecks';

const goodDeck: DeckIndex = {
  id: 'k7f3qa',
  file: 'types',
  title: 'Tipos',
  authors: 'DCU',
  summary: ['Texto e números'],
};

describe('checkDeckFields summary', () => {
  const check = (summary: unknown) =>
    contentErrorFrom(() =>
      checkDeckFields({ ...goodDeck, summary } as Partial<DeckIndex>, 'python/index.json'),
    );

  it('accepts one to six sentences', () => {
    for (const count of [1, 6]) {
      const summary = Array.from({ length: count }, (_, index) => `Ponto ${index + 1}`);
      expect(() =>
        checkDeckFields({ ...goodDeck, summary }, 'python/index.json'),
      ).not.toThrow();
    }
  });

  it('rejects a deck with no summary, naming the index file and the deck', () => {
    const { summary: _summary, ...noSummary } = goodDeck;

    const error = contentErrorFrom(() => checkDeckFields(noSummary, 'python/index.json'));

    expect(error.file).toBe('python/index.json');
    expect(error.reason).toBe(
      'The deck "types" has no summary. Every deck needs "summary", a list of short sentences saying what it covers.',
    );
  });

  it('rejects an empty list and a summary that is not a list', () => {
    expect(check([]).reason).toContain('has no summary');
    expect(check('Texto').reason).toContain('has no summary');
    expect(check(null).reason).toContain('has no summary');
  });

  it('rejects an item that is blank or not text, naming its place', () => {
    expect(check(['Bom', '   ']).reason).toBe(
      'The deck "types" has an empty summary item, or one that is not text (item 2). Every item must be a sentence.',
    );
    expect(check([3]).reason).toContain('(item 1)');
    expect(check(['a', 'b', null]).reason).toContain('(item 3)');
  });

  it('rejects more than six items, which would not fit the end screen', () => {
    const seven = Array.from({ length: 7 }, (_, index) => `Ponto ${index + 1}`);

    expect(check(seven).reason).toBe(
      'The deck "types" has 7 summary items, but at most 6 fit on the end screen.',
    );
  });
});

describe('checkDeckFields', () => {
  it('accepts a deck with an id and authors', () => {
    expect(() => checkDeckFields(goodDeck, 'python/index.json')).not.toThrow();
  });

  it('rejects a deck with no id, naming the index file and the deck', () => {
    const { id: _id, ...noId } = goodDeck;

    const error = contentErrorFrom(() => checkDeckFields(noId, 'python/index.json'));

    expect(error.file).toBe('python/index.json');
    expect(error.reason).toBe(
      'The deck "types" has no id. Every deck needs a short random id, e.g. "k7f3qa".',
    );
  });

  it('rejects an id that is only spaces', () => {
    const error = contentErrorFrom(() =>
      checkDeckFields({ ...goodDeck, id: '   ' }, 'python/index.json'),
    );

    expect(error.reason).toContain('has no id');
  });

  it('rejects a deck with no authors', () => {
    const { authors: _authors, ...noAuthors } = goodDeck;

    const error = contentErrorFrom(() => checkDeckFields(noAuthors, 'python/index.json'));

    expect(error.file).toBe('python/index.json');
    expect(error.reason).toBe('The deck "types" has no authors. Every deck needs "authors".');
  });

  it('rejects authors that are an empty text', () => {
    const error = contentErrorFrom(() =>
      checkDeckFields({ ...goodDeck, authors: '' }, 'python/index.json'),
    );

    expect(error.reason).toContain('has no authors');
  });
});

describe('checkSubjectIndex', () => {
  const index = (decks: Array<Partial<DeckIndex>>): SubjectIndex =>
    ({
      title: 'Python',
      levels: [
        { folder: 'basic', title: 'Básico', groups: [{ folder: 'a', title: 'A', decks: [goodDeck] }] },
        { folder: 'advanced', title: 'Avançado', groups: [{ folder: 'b', title: 'B', decks }] },
      ],
    }) as SubjectIndex;

  it('accepts a real index file', () => {
    const real = readJson(`${root('content-tree')}/python/index.json`) as SubjectIndex;

    expect(() => checkSubjectIndex(real, 'python/index.json')).not.toThrow();
  });

  it('rejects a bad deck in the last group of the last level', () => {
    const { id: _id, ...noId } = goodDeck;

    const error = contentErrorFrom(() =>
      checkSubjectIndex(index([goodDeck, noId]), 'python/index.json'),
    );

    expect(error.reason).toContain('has no id');
  });

  it('rejects a bad deck in the first group of the first level', () => {
    const { authors: _authors, ...noAuthors } = goodDeck;
    const bad = index([goodDeck]);
    bad.levels[0].groups[0].decks = [noAuthors as DeckIndex];

    const error = contentErrorFrom(() => checkSubjectIndex(bad, 'python/index.json'));

    expect(error.reason).toContain('has no authors');
  });
});

describe('checkUniqueIds', () => {
  const entry = (id: string, file: string): DeckEntry => ({
    id,
    file,
    title: file,
    authors: 'DCU',
    summary: ['Algo'],
    slides: [],
  });
  const subject = (folder: string, decks: DeckEntry[]): Subject => ({
    folder,
    title: folder,
    levels: [
      { folder: 'basic', title: 'Básico', groups: [{ folder: 'variables', title: 'V', decks }] },
    ],
  });
  const contentOf = (...subjects: Subject[]): Content => ({ subjects });

  it('accepts decks with different ids', () => {
    const content = contentOf(
      subject('python', [entry('aaaaaa', 'types'), entry('bbbbbb', 'names')]),
      subject('math', [entry('cccccc', 'fractions')]),
    );

    expect(() => checkUniqueIds(content)).not.toThrow();
  });

  it('rejects an id used twice, naming both decks', () => {
    const content = contentOf(subject('python', [entry('aaaaaa', 'types'), entry('aaaaaa', 'names')]));

    const error = contentErrorFrom(() => checkUniqueIds(content));

    expect(error.file).toBe('python/index.json');
    expect(error.reason).toBe(
      'The id "aaaaaa" is used by two decks: python/basic/variables/types and python/basic/variables/names. Every id must be unique.',
    );
  });

  it('rejects an id used in two different subjects, pointing at the second index', () => {
    const content = contentOf(
      subject('python', [entry('aaaaaa', 'types')]),
      subject('math', [entry('aaaaaa', 'fractions')]),
    );

    const error = contentErrorFrom(() => checkUniqueIds(content));

    expect(error.file).toBe('math/index.json');
    expect(error.reason).toContain('python/basic/variables/types and math/basic/variables/fractions');
  });
});
