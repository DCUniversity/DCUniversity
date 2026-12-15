// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent } from '../../src/compiler/loadContent';

const root = (name: string) =>
  fileURLToPath(new URL(`../test-decks/${name}`, import.meta.url));

// Rule: if the first and the last item at every level are read correctly,
// the ones in the middle are too.
describe('loadContent', () => {
  const content = loadContent(root('content-tree'));
  const first = <T,>(items: T[]) => items[0];
  const last = <T,>(items: T[]) => items[items.length - 1];

  it('reads every subject, in the order of the main index', () => {
    expect(content.subjects.map((subject) => subject.title)).toEqual(['Python', 'Matemática']);
  });

  it('reads the first subject down to its first deck', () => {
    const subject = first(content.subjects);
    const level = first(subject.levels);
    const group = first(level.groups);
    const deck = first(group.decks);

    expect([subject.title, level.folder, group.folder, deck.id]).toEqual([
      'Python',
      'basic',
      'variables',
      't3st01',
    ]);
    expect(deck.subtitle).toBe('Os tipos básicos');
    expect(deck.authors).toBe('Autores de teste');
    expect(deck.slides.map((slide) => slide.title)).toEqual(['Tipos', 'Fim da seção']);
  });

  it('reads the last subject (Math) down to its last deck', () => {
    const subject = last(content.subjects);
    const level = last(subject.levels);
    const group = last(level.groups);
    const deck = last(group.decks);

    expect([subject.title, level.folder, group.folder, deck.id]).toEqual([
      'Matemática',
      'basic',
      'fractions',
      't3st06',
    ]);
    expect(deck.slides.map((slide) => slide.title)).toEqual(['Introdução']);
  });

  it('reads the last level, group and deck inside the first subject', () => {
    const python = first(content.subjects);

    const lastLevel = last(python.levels);
    expect(python.levels.map((level) => level.folder)).toEqual(['basic', 'advanced']);
    expect(last(last(lastLevel.groups).decks).slides[0].title).toBe('Básico de classes');

    const groups = first(python.levels).groups;
    expect(groups.map((group) => group.folder)).toEqual(['variables', 'loops']);
    expect(last(last(groups).decks).slides[0].title).toBe('For');

    const decks = first(groups).decks;
    expect(decks.map((deck) => deck.id)).toEqual(['t3st01', 't3st03']);
    expect(last(decks).slides.map((slide) => slide.title)).toEqual(['Nomes']);
  });

  it('fails, naming the file, when an indexed deck is missing', () => {
    expect(() => loadContent(root('content-tree-missing-deck'))).toThrow(
      /missing\.md.*does not exist/,
    );
  });
});
