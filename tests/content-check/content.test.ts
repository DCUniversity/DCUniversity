// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vitest';
import { checkRootFolders, checkSubjectFolders } from '../../src/compiler/content/checkFolders';
import { loadContent, readJson } from '../../src/compiler/content/loadContent';
import { initHighlighter } from '../../src/compiler/deck/highlightCode';
import type { SubjectIndex } from '../../src/types/content';

const realRoot = fileURLToPath(new URL('../../content', import.meta.url));
const fixtureRoot = fileURLToPath(new URL('../e2e/content', import.meta.url));

// The decks can have code, which is colored by the highlighter.
beforeAll(initHighlighter);

// The checks every content folder must pass. `minimumDecks` is 0 for the real content, which can
// be empty before the first lesson is written, and 1 for the fixture of the browser tests.
function contentChecks(name: string, root: string, minimumDecks: number) {
  const allDecks = () =>
    loadContent(root).subjects.flatMap((subject) =>
      subject.levels.flatMap((level) => level.groups.flatMap((group) => group.decks)),
    );

  describe(name, () => {
    it('loads without any error', () => {
      expect(() => loadContent(root)).not.toThrow();
    });

    it(`has at least ${minimumDecks} decks`, () => {
      expect(allDecks().length).toBeGreaterThanOrEqual(minimumDecks);
    });

    it('gives every deck at least one slide', () => {
      for (const deck of allDecks()) expect(deck.slides.length).toBeGreaterThan(0);
    });

    it('gives every deck an id and authors', () => {
      for (const deck of allDecks()) {
        expect(deck.id.trim(), `the deck "${deck.file}" has no id`).not.toBe('');
        expect(deck.authors.trim(), `the deck "${deck.file}" has no authors`).not.toBe('');
      }
    });

    it('has no two decks with the same id', () => {
      const ids = allDecks().map((deck) => deck.id);

      expect(new Set(ids).size).toBe(ids.length);
    });

    it('has no folder or deck file that the indexes do not list', () => {
      const main = readJson(`${root}/index.json`) as { subjects: string[] };

      expect(() => checkRootFolders(root, main.subjects)).not.toThrow();
      for (const folder of main.subjects) {
        const index = readJson(`${root}/${folder}/index.json`) as SubjectIndex;
        expect(() => checkSubjectFolders(root, folder, index)).not.toThrow();
      }
    });
  });
}

// Every real deck and index file in /content.
contentChecks('the real content', realRoot, 0);

// The small content of the browser tests (tests/e2e/content): it has the decks that show every
// animation, so it must stay valid too.
contentChecks('the content of the browser tests', fixtureRoot, 2);
