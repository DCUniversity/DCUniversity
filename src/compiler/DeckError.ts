// Empty stub: the real code comes after the tests are seen failing.
export class DeckError extends Error {
  file = '';
  line = 0;
  column = 0;
  reason = '';

  constructor(_file: string, _line: number, _column: number, _reason: string) {
    super('stub: not implemented');
  }
}
