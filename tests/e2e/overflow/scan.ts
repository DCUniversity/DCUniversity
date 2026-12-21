import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { measureOverflow } from './measure';
import type { Finding, ScanError } from './report';

const TOLERANCE = 1; // px, for rounding
const SETTLE_MS = 400; // the animations and the 0.3 s shrinking of the stack are over
const MOST_MOVES = 1500; // a deck that never ends is an error, not an endless scan

// Every deck of a content folder, as `subject/level/group/file`, read from its index files.
export function listDecks(contentRoot: string): string[] {
  const read = (...parts: string[]) => JSON.parse(readFileSync(join(contentRoot, ...parts), 'utf8'));
  const decks: string[] = [];
  for (const subject of read('index.json').subjects as string[]) {
    for (const level of read(subject, 'index.json').levels) {
      for (const group of level.groups) {
        for (const deck of group.decks) {
          decks.push(`${subject}/${level.folder}/${group.folder}/${deck.file}`);
        }
      }
    }
  }
  return decks;
}

export interface DeckScan {
  findings: Finding[];
  slides: number;
  error?: ScanError;
}

// Opens a deck on its cover and goes forward, step by step, to the end screen, measuring each stop.
// The step is the number of moves made since the slide appeared (0 before any move).
export async function scanDeck(page: Page, deck: string): Promise<DeckScan> {
  const findings: Finding[] = [];
  const seen = new Set<number>();
  const fail = (reason: string): DeckScan => ({
    findings,
    slides: seen.size,
    error: { deck, reason },
  });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  // Nothing saved, except debug mode: the scan opens every deck, so the deck lock must be off.
  await page.evaluate(() => {
    window.localStorage.clear();
    window.localStorage.setItem('dcu.debug', '1');
  });
  await page.goto(`/#/${deck}`);
  try {
    await page.locator('.slide-frame').waitFor({ timeout: 15000 });
  } catch {
    const text = (await page.locator('body').innerText()).slice(0, 200).replace(/\s+/g, ' ');
    return fail(`the deck did not open: ${text}`);
  }

  const slideNumber = () => Number(page.url().split('/').pop()) || 0;
  let slide = slideNumber();
  let step = 0;
  for (let moves = 0; moves < MOST_MOVES; moves++) {
    await page.waitForTimeout(SETTLE_MS);
    seen.add(slide);
    const raw = await page.evaluate(measureOverflow, TOLERANCE);
    for (const r of raw) findings.push({ deck, slide, step, ...r });
    if (await page.locator('.end-title').count()) return { findings, slides: seen.size };
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(50);
    const now = slideNumber();
    if (now !== slide) {
      slide = now;
      step = 0;
    } else {
      step++;
    }
  }
  return fail(`no end screen after ${MOST_MOVES} moves`);
}
