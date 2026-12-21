import { expect, test } from '@playwright/test';
import { groupFindings } from './report';
import { listDecks, scanDeck } from './scan';

// The scan itself, on the small fixture content: a slide that fits is clean, and a slide with a
// list that is too long is found, with the footer and the slide edge named.
test('lists the decks of a content folder', () => {
  expect(listDecks('tests/e2e/content')).toEqual([
    'python/basic/variables/types',
    'python/basic/variables/names',
    'python/basic/overflow/fits',
    'python/basic/overflow/overflows',
  ]);
});

test('a deck that fits has no findings, and every slide is visited', async ({ page }) => {
  const result = await scanDeck(page, 'python/basic/overflow/fits');

  expect(result.error).toBeUndefined();
  expect(result.findings).toEqual([]);
  expect(result.slides).toBeGreaterThanOrEqual(2); // the cover and the slide
});

test('a deck with a list that is too long is found, below the slide and in the footer', async ({ page }) => {
  const result = await scanDeck(page, 'python/basic/overflow/overflows');

  expect(result.error).toBeUndefined();
  const kinds = new Set(groupFindings(result.findings).map((g) => g.kind));
  expect(kinds.has('outside')).toBe(true);
  expect(kinds.has('footer')).toBe(true);
  expect(result.findings.every((f) => f.deck === 'python/basic/overflow/overflows')).toBe(true);
});

test('a deck that does not exist is an error, not a pass', async ({ page }) => {
  const result = await scanDeck(page, 'python/basic/overflow/nothing');

  expect(result.error?.deck).toBe('python/basic/overflow/nothing');
});
