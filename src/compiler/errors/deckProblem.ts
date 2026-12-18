import type { DeckProblem } from '../../types/content';
import { ContentError } from './ContentError.ts';
import { DeckError } from './DeckError.ts';

// The error of one deck as plain data, to keep in the content. Returns undefined for any other
// error, which must not be hidden.
export function toProblem(error: unknown): DeckProblem | undefined {
  if (error instanceof DeckError) {
    return { file: error.file, line: error.line, column: error.column, reason: error.reason };
  }
  if (error instanceof ContentError) return { file: error.file, reason: error.reason };
  return undefined;
}
