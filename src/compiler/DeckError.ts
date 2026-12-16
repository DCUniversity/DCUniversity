// An error in a deck. It says exactly where (file, line, column) and why (reason).
export class DeckError extends Error {
  readonly file: string;
  readonly line: number;
  readonly column: number;
  readonly reason: string;

  constructor(file: string, line: number, column: number, reason: string) {
    super(`${file}:${line}:${column}: ${reason}`);
    this.name = 'DeckError';
    this.file = file;
    this.line = line;
    this.column = column;
    this.reason = reason;
  }
}
