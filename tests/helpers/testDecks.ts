import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Absolute path of a folder or file inside tests/test-decks/.
export const testDeckPath = (name: string) =>
  fileURLToPath(new URL(`../test-decks/${name}`, import.meta.url));

// Text of a file inside tests/test-decks/.
export const readTestDeck = (name: string) => readFileSync(testDeckPath(name), 'utf8');
