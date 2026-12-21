import { existsSync, readFileSync } from 'node:fs';
import { ContentError } from '../errors/ContentError.ts';

// Reads and parses a JSON file. A missing or invalid file fails with a ContentError, naming the path.
// It is a file of its own so that the PDF command can read the indexes without loading the deck reader.
export function readJson(path: string): unknown {
  if (!existsSync(path)) throw new ContentError(path, 'The file does not exist.');
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    throw new ContentError(path, 'The file is not valid JSON.');
  }
}
