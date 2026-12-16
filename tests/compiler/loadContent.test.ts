// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  loadContent,
  loadDeck,
  loadGroup,
  loadLevel,
  loadSubject,
  readJson,
} from '../../src/compiler/loadContent';
import type { SubjectIndex } from '../../src/types/content';
import { testDeckPath as root } from '../helpers/testDecks';

const first = <T,>(items: T[]) => items[0];
const last = <T,>(items: T[]) => items[items.length - 1];

const tree = root('content-tree');

// Read inside each test, so a failure here fails that test only.
const pythonIndex = () => readJson(`${tree}/python/index.json`) as SubjectIndex;

describe('readJson', () => {
  it('reads a JSON file', () => {
    expect(readJson(`${tree}/index.json`)).toEqual({ subjects: ['python', 'math'] });
  });

  it('fails, naming the file, when the file does not exist', () => {
    expect(() => readJson(root('content-tree/nothing.json'))).toThrow(
      /nothing\.json.*does not exist/,
    );
  });

  it('fails, naming the file, when the JSON is not valid', () => {
    expect(() => readJson(root('invalid-json/bad.json'))).toThrow(/bad\.json.*not valid JSON/);
  });
});

describe('loadDeck', () => {
  it('reads the deck file and returns the index data with the slides', () => {
    const basicLevel = first(pythonIndex().levels);
    const variablesGroup = first(basicLevel.groups);
    const typesEntry = first(variablesGroup.decks);

    const deck = loadDeck(tree, 'python/basic/variables', typesEntry);

    expect([deck.id, deck.title, deck.subtitle, deck.authors]).toEqual([
      't3st01',
      'Tipos',
      'Os tipos básicos',
      'Autores de teste',
    ]);
    expect(deck.slides.map((slide) => slide.title)).toEqual(['Tipos', 'Fim da seção']);
  });

  it('fails, naming the file, when the deck file is missing', () => {
    const basicLevel = first(pythonIndex().levels);
    const variablesGroup = first(basicLevel.groups);
    const typesEntry = first(variablesGroup.decks);
    const missingEntry = { ...typesEntry, file: 'missing' };

    expect(() => loadDeck(tree, 'python/basic/variables', missingEntry)).toThrow(
      /python\/basic\/variables\/missing\.md.*does not exist/,
    );
  });
});

describe('loadGroup', () => {
  it('loads every deck of the group, in order', () => {
    const basicLevel = first(pythonIndex().levels);
    const variablesGroup = first(basicLevel.groups);

    const group = loadGroup(tree, 'python/basic', variablesGroup);

    const lastDeck = last(group.decks);
    expect([group.folder, group.title]).toEqual(['variables', 'Variáveis']);
    expect(group.decks.map((deck) => deck.id)).toEqual(['t3st01', 't3st03']);
    expect(lastDeck.slides.map((slide) => slide.title)).toEqual(['Nomes']);
  });
});

describe('loadLevel', () => {
  it('loads every group of the level, in order', () => {
    const basicLevel = first(pythonIndex().levels);

    const level = loadLevel(tree, 'python', basicLevel);

    const lastGroup = last(level.groups);
    const lastDeck = last(lastGroup.decks);
    expect([level.folder, level.title]).toEqual(['basic', 'Básico']);
    expect(level.groups.map((group) => group.folder)).toEqual(['variables', 'loops']);
    expect(lastDeck.slides[0].title).toBe('For');
  });
});

describe('loadSubject', () => {
  it('loads every level of the subject, in order', () => {
    const subject = loadSubject(tree, 'python');

    const lastLevel = last(subject.levels);
    const lastGroup = last(lastLevel.groups);
    const lastDeck = last(lastGroup.decks);
    expect([subject.folder, subject.title]).toEqual(['python', 'Python']);
    expect(subject.levels.map((level) => level.folder)).toEqual(['basic', 'advanced']);
    expect(lastDeck.slides[0].title).toBe('Básico de classes');
  });
});

// Rule: if the first and the last item at every level are read correctly,
// the ones in the middle are too.
describe('loadContent', () => {
  it('reads every subject, in the order of the main index', () => {
    const content = loadContent(tree);

    expect(content.subjects.map((subject) => subject.title)).toEqual(['Python', 'Matemática']);
  });

  it('reads the first subject down to its first deck', () => {
    const content = loadContent(tree);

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
    const content = loadContent(tree);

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
    const content = loadContent(tree);
    const python = first(content.subjects);

    const lastLevel = last(python.levels);
    const lastLevelGroup = last(lastLevel.groups);
    const lastLevelDeck = last(lastLevelGroup.decks);
    expect(python.levels.map((level) => level.folder)).toEqual(['basic', 'advanced']);
    expect(lastLevelDeck.slides[0].title).toBe('Básico de classes');

    const basicLevel = first(python.levels);
    const lastGroup = last(basicLevel.groups);
    const lastGroupDeck = last(lastGroup.decks);
    expect(basicLevel.groups.map((group) => group.folder)).toEqual(['variables', 'loops']);
    expect(lastGroupDeck.slides[0].title).toBe('For');

    const variablesGroup = first(basicLevel.groups);
    const lastDeck = last(variablesGroup.decks);
    expect(variablesGroup.decks.map((deck) => deck.id)).toEqual(['t3st01', 't3st03']);
    expect(lastDeck.slides.map((slide) => slide.title)).toEqual(['Nomes']);
  });

  it('fails, naming the file, when an indexed deck is missing', () => {
    expect(() => loadContent(root('content-tree-missing-deck'))).toThrow(
      /missing\.md.*does not exist/,
    );
  });
});
