// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vitest';
import { checkRootFolders, checkSubjectFolders } from '../../src/compiler/content/checkFolders';
import { loadContent, readJson } from '../../src/compiler/content/loadContent';
import { initHighlighter } from '../../src/compiler/deck/highlightCode';
import type { SubjectIndex } from '../../src/types/content';

const contentRoot = fileURLToPath(new URL('../../content', import.meta.url));

// The decks can have code, which is colored by the highlighter.
beforeAll(initHighlighter);

const allDecks = () =>
  loadContent(contentRoot).subjects.flatMap((subject) =>
    subject.levels.flatMap((level) => level.groups.flatMap((group) => group.decks)),
  );

// Every real deck and index file in /content. More checks join this file in step 3.
describe('the real content', () => {
  it('loads without any error', () => {
    expect(() => loadContent(contentRoot)).not.toThrow();
  });

  it('has at least one subject with at least one deck', () => {
    const content = loadContent(contentRoot);

    const subject = content.subjects[0];
    const level = subject.levels[0];
    const group = level.groups[0];
    expect(group.decks.length).toBeGreaterThan(0);
  });

  it('gives every deck at least one slide', () => {
    const decks = allDecks();

    expect(decks.length).toBeGreaterThan(0);
    for (const deck of decks) expect(deck.slides.length).toBeGreaterThan(0);
  });

  it('gives every deck an id and authors', () => {
    const decks = allDecks();

    expect(decks.length).toBeGreaterThan(0);
    for (const deck of decks) {
      expect(deck.id.trim(), `the deck "${deck.file}" has no id`).not.toBe('');
      expect(deck.authors.trim(), `the deck "${deck.file}" has no authors`).not.toBe('');
    }
  });

  it('has no two decks with the same id', () => {
    const ids = allDecks().map((deck) => deck.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has no folder or deck file that the indexes do not list', () => {
    const main = readJson(`${contentRoot}/index.json`) as { subjects: string[] };

    expect(() => checkRootFolders(contentRoot, main.subjects)).not.toThrow();
    for (const folder of main.subjects) {
      const index = readJson(`${contentRoot}/${folder}/index.json`) as SubjectIndex;
      expect(() => checkSubjectFolders(contentRoot, folder, index)).not.toThrow();
    }
  });
});
