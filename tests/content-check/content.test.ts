// @vitest-environment node
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { loadContent } from '../../src/compiler/loadContent';

const contentRoot = fileURLToPath(new URL('../../content', import.meta.url));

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
    const content = loadContent(contentRoot);

    const decks = content.subjects.flatMap((subject) =>
      subject.levels.flatMap((level) => level.groups.flatMap((group) => group.decks)),
    );
    expect(decks.length).toBeGreaterThan(0);
    for (const deck of decks) expect(deck.slides.length).toBeGreaterThan(0);
  });
});
