// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  checkRootFolders,
  checkSubjectFolders,
  checkUnlisted,
  listDeckFiles,
  listFolders,
} from '../../../src/compiler/content/checkFolders';
import { readJson } from '../../../src/compiler/content/loadContent';
import type { GroupIndex, LevelIndex, SubjectIndex } from '../../../src/types/content';
import { contentErrorFrom } from '../../helpers/contentErrors';
import { testDeckPath as root } from '../../helpers/testDecks';

// tests/test-decks/folders/ has: stray/, .hidden/, python/{images, advanced, basic/{loops, variables/{types.md, extra.md, oops/, images/}}}
const folders = root('folders');

describe('listFolders', () => {
  it('lists the folders, sorted, skipping files and hidden folders', () => {
    expect(listFolders(folders)).toEqual(['python', 'stray']);
  });

  it('lists the folders of a subject', () => {
    expect(listFolders(`${folders}/python`)).toEqual(['advanced', 'basic', 'images']);
  });

  it('returns nothing for a folder that does not exist', () => {
    expect(listFolders(`${folders}/nothing`)).toEqual([]);
  });
});

describe('listDeckFiles', () => {
  it('lists the .md files without the extension, sorted, skipping folders', () => {
    expect(listDeckFiles(`${folders}/python/basic/variables`)).toEqual(['extra', 'types']);
  });

  it('skips files that are not .md', () => {
    expect(listDeckFiles(`${folders}/stray`)).toEqual([]);
  });

  it('returns nothing for a folder that does not exist', () => {
    expect(listDeckFiles(`${folders}/nothing`)).toEqual([]);
  });
});

describe('checkUnlisted', () => {
  it('accepts folders that are all listed', () => {
    expect(() => checkUnlisted(folders, '', ['python', 'stray'], 'folder')).not.toThrow();
  });

  it('rejects a folder that is not listed, naming its path', () => {
    const error = contentErrorFrom(() => checkUnlisted(folders, '', ['python'], 'folder'));

    expect(error.file).toBe('stray');
    expect(error.reason).toBe('This folder is not listed in the index. List it, or delete it.');
  });

  it('names the path of a folder inside another folder', () => {
    const error = contentErrorFrom(() =>
      checkUnlisted(folders, 'python', ['basic', 'images'], 'folder'),
    );

    expect(error.file).toBe('python/advanced');
  });

  it('skips the ignored names', () => {
    const listed = ['basic', 'advanced'];

    expect(() => checkUnlisted(folders, 'python', listed, 'folder', ['images'])).not.toThrow();
    expect(() => checkUnlisted(folders, 'python', listed, 'folder')).toThrow(/images/);
  });

  it('accepts deck files that are all listed', () => {
    const dir = 'python/basic/variables';

    expect(() => checkUnlisted(folders, dir, ['types', 'extra'], 'deck')).not.toThrow();
  });

  it('rejects a deck file that is not listed, naming its path', () => {
    const error = contentErrorFrom(() =>
      checkUnlisted(folders, 'python/basic/variables', ['types'], 'deck'),
    );

    expect(error.file).toBe('python/basic/variables/extra.md');
    expect(error.reason).toBe('This deck file is not listed in the index. List it, or delete it.');
  });
});

describe('checkRootFolders', () => {
  it('accepts content whose folders are all subjects', () => {
    expect(() => checkRootFolders(folders, ['python', 'stray'])).not.toThrow();
  });

  it('rejects a folder of content/ that is not a listed subject', () => {
    const error = contentErrorFrom(() => checkRootFolders(folders, ['python']));

    expect(error.file).toBe('stray');
  });
});

describe('checkSubjectFolders', () => {
  const deck = (file: string) => ({ id: file, file, title: file, authors: 'DCU', summary: ['Algo'] });
  const group = (folder: string, decks: string[]): GroupIndex => ({
    folder,
    title: folder,
    decks: decks.map(deck),
  });
  const level = (folder: string, groups: GroupIndex[]): LevelIndex => ({
    folder,
    title: folder,
    groups,
  });
  const subject = (levels: LevelIndex[]): SubjectIndex => ({ title: 'Python', levels });
  const variables = group('variables', ['types', 'extra']);
  const loops = group('loops', []);

  it('accepts a subject whose folders and decks are all listed, ignoring images folders', () => {
    const tree = root('content-tree-with-images');
    const index = readJson(`${tree}/python/index.json`) as SubjectIndex;

    expect(() => checkSubjectFolders(tree, 'python', index)).not.toThrow();
  });

  it('accepts an exercises folder inside a group, with .md files that are not decks', () => {
    const tree = root('content-tree-with-exercises');
    const index = readJson(`${tree}/python/index.json`) as SubjectIndex;

    expect(() => checkSubjectFolders(tree, 'python', index)).not.toThrow();
  });

  it('rejects a level folder that is not listed', () => {
    const index = subject([level('basic', [variables, loops])]);

    const error = contentErrorFrom(() => checkSubjectFolders(folders, 'python', index));

    expect(error.file).toBe('python/advanced');
  });

  it('rejects a group folder that is not listed', () => {
    const index = subject([level('basic', [variables]), level('advanced', [])]);

    const error = contentErrorFrom(() => checkSubjectFolders(folders, 'python', index));

    expect(error.file).toBe('python/basic/loops');
  });

  it('rejects a deck file that is not listed', () => {
    const tree = root('content-tree-unlisted-deck');
    const index = readJson(`${tree}/python/index.json`) as SubjectIndex;

    const error = contentErrorFrom(() => checkSubjectFolders(tree, 'python', index));

    expect(error.file).toBe('python/basic/variables/extra.md');
  });

  it('rejects a folder inside a group, other than images and exercises', () => {
    const index = subject([level('basic', [variables, loops]), level('advanced', [])]);

    const error = contentErrorFrom(() => checkSubjectFolders(folders, 'python', index));

    expect(error.file).toBe('python/basic/variables/oops');
  });
});
