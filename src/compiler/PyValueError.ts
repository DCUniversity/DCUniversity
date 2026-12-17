import { DeckError } from './DeckError.ts';

// A problem inside a Python value: where (characters from the start of the text) and why.
export class PyValueError extends Error {
  constructor(
    readonly offset: number,
    readonly reason: string,
  ) {
    super(reason);
  }
}

// The same problem as a DeckError in a file. firstColumn is the column of the first character of the text.
export function toDeckError(
  error: PyValueError,
  file: string,
  line: number,
  firstColumn: number,
): DeckError {
  return new DeckError(file, line, firstColumn + error.offset, error.reason);
}
