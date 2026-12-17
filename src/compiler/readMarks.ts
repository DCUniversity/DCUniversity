import type { ListMark, PyValue } from '../types/slide';
import { DeckError } from './DeckError.ts';
import { keyOf, PyValueError, toDeckError, ValueReader } from './readValue.ts';
import type { FileLine } from './stepLines.ts';

const INDEX_HELP = 'A list index must be a whole number, like [1] or [0:2].';

// True when the line is a mark= line.
export function isMarkLine(entry: FileLine): boolean {
  return /^\s*mark\s*=/.test(entry.text);
}

// The text after the first = of a mark= line, and the column of its first character.
function afterEquals(entry: FileLine): { rest: string; column: number } {
  const at = entry.text.indexOf('=');
  return { rest: entry.text.slice(at + 1), column: at + 2 };
}

// How many items a list has, in words, for an error.
function countText(count: number): string {
  if (count === 0) return 'The list has 0 items.';
  if (count === 1) return 'The list has 1 item (index 0, or -1).';
  return `The list has ${count} items (indexes 0 to ${count - 1}, or -${count} to -1).`;
}

// One part between brackets of a list mark: an index, or a slice (to is open when it is left out).
type Part = { index: number } | { from: number; to?: number };

// Reads the marks of a mark= line one by one, separated by ;. readMark reads one mark starting at
// its [ and returns where it ends.
function readEachMark<T>(
  entry: FileLine,
  file: string,
  noMark: string,
  readMark: (rest: string, start: number, fail: (reason: string, offset: number) => DeckError) => [T, number],
): T[] {
  const { rest, column } = afterEquals(entry);
  const fail = (reason: string, offset: number) =>
    new DeckError(file, entry.line, column + offset, reason);
  const spaces = (from: number) => from + (/^[ \t]*/.exec(rest.slice(from))?.[0].length ?? 0);

  const marks: T[] = [];
  let pos = spaces(0);
  if (pos >= rest.length) throw fail(noMark, 0);
  for (;;) {
    const [mark, end] = readMark(rest, pos, fail);
    marks.push(mark);
    pos = spaces(end);
    if (pos >= rest.length) return marks;
    if (rest[pos] !== ';') throw fail('Expected ; between marks.', pos);
    pos = spaces(pos + 1);
    if (pos >= rest.length) throw fail('A mark is missing after ;.', pos);
  }
}

// A mark= line of a list diagram: one or more index expressions such as [1], [0:2] or [0][1],
// separated by ;. items is the list that the marks point into.
export function readListMarks(entry: FileLine, file: string, items: PyValue[]): ListMark[] {
  return readEachMark(
    entry,
    file,
    'mark= needs at least one index between brackets, like mark=[1].',
    (rest, start, fail) => {
      if (rest[start] !== '[') {
        throw fail('A mark is written between brackets, like mark=[1].', start);
      }
      const parts: Part[] = [];
      let pos = start;
      while (rest[pos] === '[') {
        const [part, end] = readPart(rest, pos, fail);
        parts.push(part);
        pos = end;
      }
      return [resolveMark(parts, items, rest.slice(start, pos), start, fail), pos];
    },
  );
}

// One [index] or [from:to], starting at the [.
function readPart(
  rest: string,
  start: number,
  fail: (reason: string, offset: number) => DeckError,
): [Part, number] {
  let pos = start + 1;
  const skip = () => {
    while (rest[pos] === ' ' || rest[pos] === '\t') pos++;
  };
  const number = (): number | undefined => {
    skip();
    const digits = /^-?\d+/.exec(rest.slice(pos))?.[0];
    if (digits === undefined) return undefined;
    pos += digits.length;
    return Number(digits);
  };
  const close = () => {
    skip();
    if (pos >= rest.length) throw fail('The closing ] is missing.', pos);
    if (rest[pos] !== ']') throw fail(INDEX_HELP, pos);
    pos++;
  };

  const from = number();
  skip();
  if (rest[pos] === ':') {
    pos++;
    const to = number();
    close();
    return [{ from: from ?? 0, to }, pos];
  }
  if (from === undefined) throw fail(INDEX_HELP, pos);
  close();
  return [{ index: from }, pos];
}

// Checks the parts of one mark against the list and turns them into a ListMark.
function resolveMark(
  parts: Part[],
  items: PyValue[],
  source: string,
  start: number,
  fail: (reason: string, offset: number) => DeckError,
): ListMark {
  if (parts.slice(0, -1).some((part) => 'from' in part)) {
    throw fail('A slice must be the last part of a mark.', start);
  }
  const path: number[] = [];
  let current = items;
  const outside = () =>
    fail(`The mark ${source} is outside the list. ${countText(current.length)}`, start);

  // A negative number counts from the end, as in Python. Returns the real position, or undefined
  // when it is before the first item. allowEnd lets a slice bound be exactly the length.
  const real = (number: number, allowEnd: boolean): number | undefined => {
    const at = number < 0 ? number + current.length : number;
    const last = allowEnd ? current.length : current.length - 1;
    return at < 0 || at > last ? undefined : at;
  };

  for (const [position, part] of parts.entries()) {
    if ('from' in part) {
      const from = real(part.from, true);
      const to = part.to === undefined ? current.length : real(part.to, true);
      if (from === undefined || to === undefined) throw outside();
      if (from >= to) {
        throw fail(
          `The slice ${source} marks no items. Its start must be smaller than its end.`,
          start,
        );
      }
      return { path, slice: { from, to } };
    }
    const index = real(part.index, false);
    if (index === undefined) throw outside();
    path.push(index);
    const item = current[index];
    if (position < parts.length - 1) {
      if (item.kind !== 'list' && item.kind !== 'tuple') {
        throw fail(
          `The item ${item.source} is not a list or a tuple, so nothing inside it can be marked.`,
          start,
        );
      }
      current = item.items;
    }
  }
  return { path };
}

// A mark= line of a dictionary: one or more keys such as ['ana'], separated by ;.
export function readDictMarks(
  entry: FileLine,
  file: string,
  entries: { key: PyValue; value: PyValue }[],
): PyValue[] {
  const keys = new Set(entries.map((one) => keyOf(one.key)));
  const column = afterEquals(entry).column;
  return readEachMark(
    entry,
    file,
    "mark= needs at least one key between brackets, like mark=['ana'].",
    (rest, start, fail) => {
      if (rest[start] !== '[') {
        throw fail("A mark is written between brackets, like mark=['ana'].", start);
      }
      const reader = new ValueReader(rest, start + 1);
      let key: PyValue;
      try {
        key = reader.readValue();
        if (reader.peek() === undefined) reader.fail('The closing ] is missing.');
        if (reader.peek() !== ']') reader.fail('Expected ] after the key.');
      } catch (error) {
        if (error instanceof PyValueError) throw toDeckError(error, file, entry.line, column);
        throw error;
      }
      if (!keys.has(keyOf(key))) {
        throw fail(`The mark ${key.source} is not a key of the dictionary.`, start);
      }
      return [key, reader.pos + 1];
    },
  );
}
