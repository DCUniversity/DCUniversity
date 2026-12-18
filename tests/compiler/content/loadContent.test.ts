// @vitest-environment node
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  loadContent,
  loadDeck,
  loadGroup,
  loadLevel,
  loadSubject,
  readJson,
} from '../../../src/compiler/content/loadContent';
import type { SubjectIndex } from '../../../src/types/content';
import { contentErrorFrom } from '../../helpers/contentErrors';
import { errorFrom, position } from '../../helpers/markdown';
import { testDeckPath as root } from '../../helpers/testDecks';

const first = <T,>(items: T[]) => items[0];
const last = <T,>(items: T[]) => items[items.length - 1];

const tree = root('content-tree');

// Read inside each test, so a failure here fails that test only.
const pythonIndex = () => readJson(`${tree}/python/index.json`) as SubjectIndex;

describe('readJson', () => {
  it('reads a JSON file', () => {
    expect(readJson(`${tree}/index.json`)).toEqual({ subjects: ['python', 'math'] });
  });

  it('fails with a ContentError, naming the file, when the file does not exist', () => {
    const error = contentErrorFrom(() => readJson(root('content-tree/nothing.json')));

    expect(error.file).toContain('nothing.json');
    expect(error.reason).toBe('The file does not exist.');
  });

  it('fails with a ContentError, naming the file, when the JSON is not valid', () => {
    const error = contentErrorFrom(() => readJson(root('invalid-json/bad.json')));

    expect(error.file).toContain('bad.json');
    expect(error.reason).toBe('The file is not valid JSON.');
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

  it('fails with a ContentError, naming the file, when the deck file is missing', () => {
    const basicLevel = first(pythonIndex().levels);
    const variablesGroup = first(basicLevel.groups);
    const typesEntry = first(variablesGroup.decks);
    const missingEntry = { ...typesEntry, file: 'missing' };

    const error = contentErrorFrom(() => loadDeck(tree, 'python/basic/variables', missingEntry));

    expect(error.file).toBe('python/basic/variables/missing.md');
    expect(error.reason).toBe('The deck file listed in the index does not exist.');
  });
});

// images-tree has image files in python/images (the subject) and python/basic/variables/images (the group).
describe('loadDeck with images', () => {
  const imagesTree = root('images-tree');
  const entry = (file: string) => ({ id: 'x', file, title: file, authors: 'DCU', summary: ['Algo'] });
  const loadImages = (file: string) => loadDeck(imagesTree, 'python/basic/variables', entry(file));

  it('points each image at its file, from the group folder or from the subject folder', () => {
    const deck = loadImages('pics');

    const slide = deck.slides[0];
    const body = slide.kind === 'normal' ? slide.body : [];
    expect(body.map((block) => block.kind === 'image' && block.src)).toEqual([
      join(imagesTree, 'python/basic/variables/images/group.svg'),
      join(imagesTree, 'python/images/subject.svg'),
    ]);
  });

  it('rejects a name that exists in both images folders, naming both files, at the image', () => {
    const error = errorFrom(() => loadImages('twice'));

    expect(error.reason).toBe(
      'The image "both.svg" exists in two places: python/basic/variables/images/both.svg and python/images/both.svg. Use different names.',
    );
    expect(error.file).toBe('python/basic/variables/twice.md');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects an image that exists only in the images folder of another group', () => {
    const error = errorFrom(() => loadImages('missing'));

    expect(error.reason).toContain('The image file "other.svg" does not exist');
  });
});

// content-tree-mixed has three decks in one group: good (works), broken (a DeckError at 3:1) and
// gone (listed in the index, but its file does not exist).
describe('keeping deck errors (while writing decks)', () => {
  const mixed = root('content-tree-mixed');
  const entry = (file: string) => ({ id: 'x', file, title: file, authors: 'DCU', summary: ['Algo'] });
  const decksOf = (content: ReturnType<typeof loadContent>) =>
    content.subjects[0].levels[0].groups[0].decks;

  it('keeps the error of a broken deck instead of throwing, with no slides', () => {
    const deck = loadDeck(mixed, 'python/basic/variables', entry('broken'), true);

    expect(deck.slides).toEqual([]);
    expect(deck.error).toEqual({
      file: 'python/basic/variables/broken.md',
      line: 3,
      column: 1,
      reason: 'Headings of level 2 and below are not allowed inside a slide. Split the slide.',
    });
  });

  it('keeps the error of a missing deck file, with no line or column', () => {
    const deck = loadDeck(mixed, 'python/basic/variables', entry('gone'), true);

    expect(deck.error).toEqual({
      file: 'python/basic/variables/gone.md',
      reason: 'The deck file listed in the index does not exist.',
    });
  });

  it('does not add an error to a deck that works', () => {
    const deck = loadDeck(mixed, 'python/basic/variables', entry('good'), true);

    expect('error' in deck).toBe(false);
    expect(deck.slides).toHaveLength(1);
  });

  it('still throws when errors are not kept, which is what fails the build', () => {
    expect(() => loadDeck(mixed, 'python/basic/variables', entry('broken'))).toThrow(/broken\.md:3:1/);
    expect(() => loadDeck(mixed, 'python/basic/variables', entry('gone'), false)).toThrow(/gone\.md/);
  });

  it('loads the other decks of the tree while one is broken', () => {
    const decks = decksOf(loadContent(mixed, true));

    expect(decks.map((deck) => deck.file)).toEqual(['good', 'broken', 'gone']);
    expect(decks.map((deck) => deck.error === undefined)).toEqual([true, false, false]);
    expect(decks[0].slides).toHaveLength(1);
  });

  it('keeps going through groups, levels and subjects when errors are kept', () => {
    const content = loadContent(mixed, true);
    const group = loadGroup(mixed, 'python/basic', content.subjects[0].levels[0].groups[0] as never, true);
    const level = loadLevel(mixed, 'python', content.subjects[0].levels[0] as never, true);
    const subject = loadSubject(mixed, 'python', true);

    expect(group.decks[1].error).toBeDefined();
    expect(level.groups[0].decks[1].error).toBeDefined();
    expect(subject.levels[0].groups[0].decks[2].error).toBeDefined();
  });

  it('still throws for a problem that is not inside one deck, such as a bad index', () => {
    const error = contentErrorFrom(() => loadContent(root('content-tree-no-id'), true));

    expect(error.file).toContain('index.json');
  });

  it('still fails for a duplicate id, even when errors are kept', () => {
    const error = contentErrorFrom(() => loadContent(root('content-tree-duplicate-id'), true));

    expect(error.reason).toContain('is used by two decks');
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
    const error = contentErrorFrom(() => loadContent(root('content-tree-missing-deck')));

    expect(error.file).toBe('python/basic/variables/missing.md');
  });
});

// The index and folder checks, running inside loadContent. Each broken tree has one problem.
describe('loadContent checks', () => {
  const errorOfTree = (name: string) => contentErrorFrom(() => loadContent(root(name)));

  it('rejects a deck with no id', () => {
    const error = errorOfTree('content-tree-no-id');

    expect(error.file).toBe('python/index.json');
    expect(error.reason).toContain('The deck "types" has no id');
  });

  it('rejects a deck with no authors', () => {
    const error = errorOfTree('content-tree-no-authors');

    expect(error.file).toBe('python/index.json');
    expect(error.reason).toContain('The deck "types" has no authors');
  });

  it('rejects an id used by two decks', () => {
    const error = errorOfTree('content-tree-duplicate-id');

    expect(error.reason).toContain('The id "t3st20" is used by two decks');
    expect(error.reason).toContain('python/basic/variables/types and python/basic/loops/for');
  });

  it('rejects a deck file that the index does not list', () => {
    const error = errorOfTree('content-tree-unlisted-deck');

    expect(error.file).toBe('python/basic/variables/extra.md');
  });

  it('rejects a group folder that the index does not list', () => {
    const error = errorOfTree('content-tree-unlisted-folder');

    expect(error.file).toBe('python/basic/loops');
  });

  it('rejects a subject folder that content/index.json does not list', () => {
    const error = errorOfTree('content-tree-unlisted-subject');

    expect(error.file).toBe('math');
  });

  it('loads a tree with images folders, ignoring them', () => {
    const content = loadContent(root('content-tree-with-images'));

    const subject = first(content.subjects);
    const deck = first(first(first(subject.levels).groups).decks);
    expect(deck.id).toBe('t3st50');
  });

  it('still loads the valid tree', () => {
    expect(() => loadContent(tree)).not.toThrow();
  });
});
