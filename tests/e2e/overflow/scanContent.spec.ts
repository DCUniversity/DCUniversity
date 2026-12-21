import { mkdirSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { groupFindings } from './report';
import { listDecks, scanDeck } from './scan';

// `npm run test:overflow` (docs/specs/code/overflow-check.md): every slide and step of every deck
// of the content, measured in a real browser. Each deck writes its result to
// test-results/overflow/decks/; run.ts merges them into the report.
const contentRoot = process.env.CONTENT_DIR ?? 'content';

test.describe.configure({ mode: 'parallel' });

for (const deck of listDecks(contentRoot)) {
  test(`no overflow in ${deck}`, async ({ page }) => {
    const result = await scanDeck(page, deck);
    mkdirSync('test-results/overflow/decks', { recursive: true });
    writeFileSync(
      `test-results/overflow/decks/${deck.replaceAll('/', '__')}.json`,
      JSON.stringify({ deck, ...result }),
    );
    expect({
      error: result.error?.reason,
      overflows: groupFindings(result.findings).map((g) => `slide ${g.slide}: ${g.kind} ${g.element}`),
    }).toEqual({ error: undefined, overflows: [] });
  });
}
