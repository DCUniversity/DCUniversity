import type { Mark, PyValue } from '../../types/slide';
import { DeckError } from '../errors/DeckError.ts';
import { keyOf, PyValueError, ValueReader } from './readValue.ts';
import type { FileLine } from './stepLines.ts';

const INDEX_HELP = 'A list index must be a whole number, like [1] or [0:2].';
const KEY_HELP = "A key is needed between the brackets, like ['ana'].";

type Fail = (reason: string, offset: number) => DeckError;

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

// One part between brackets of a mark: a key or an index (empty when the brackets are empty), or a
// slice (either side may be left out). at is where the part starts, for errors.
type Part =
  | { slice: false; at: number; key?: PyValue }
  | { slice: true; at: number; from?: PyValue; to?: PyValue };

// One [key], [index], [] or [from:to], starting at the [. Returns the part and where it ends.
function readPart(rest: string, start: number, fail: Fail): [Part, number] {
  const reader = new ValueReader(rest, start + 1);
  try {
    reader.skipSpaces();
    const at = reader.pos;
    let part: Part = { slice: false, at };
    if (reader.peek() !== ']') {
      const first = reader.peek() === ':' ? undefined : reader.readValue();
      if (reader.peek() === ':') {
        reader.pos++;
        part = { slice: true, at, from: first, to: reader.peek() === ']' ? undefined : reader.readValue() };
      } else {
        part = { slice: false, at, key: first };
      }
    }
    if (reader.peek() === undefined) reader.fail('The closing ] is missing.');
    if (reader.peek() !== ']') reader.fail('Expected ] here.');
    return [part, reader.pos + 1];
  } catch (error) {
    if (error instanceof PyValueError) throw fail(error.reason, error.offset);
    throw error;
  }
}

// The whole number that a list index or slice bound holds, or an error at the part.
function wholeNumber(value: PyValue, part: Part, fail: Fail): number {
  if (value.kind !== 'int') throw fail(INDEX_HELP, part.at);
  return Number(value.value);
}

// Follows the parts of one mark through the value, one container at a time, and returns the
// positions it went through (the place of an item in a list or tuple, the place of a key's row in
// a dictionary), and the slice when the mark ends with one.
function resolveMark(parts: Part[], top: PyValue, source: string, start: number, fail: Fail): Mark {
  if (parts.slice(0, -1).some((part) => part.slice)) {
    throw fail('A slice must be the last part of a mark.', start);
  }
  const path: number[] = [];
  let current = top;
  for (const part of parts) {
    if (current.kind === 'list' || current.kind === 'tuple') {
      const items = current.items;
      const outside = () =>
        fail(`The mark ${source} is outside the list. ${countText(items.length)}`, start);
      // A negative number counts from the end, as in Python. undefined means before the first item.
      const real = (number: number, allowEnd: boolean): number | undefined => {
        const at = number < 0 ? number + items.length : number;
        return at < 0 || at > (allowEnd ? items.length : items.length - 1) ? undefined : at;
      };
      if (part.slice) {
        const from = part.from === undefined ? 0 : real(wholeNumber(part.from, part, fail), true);
        const to = part.to === undefined ? items.length : real(wholeNumber(part.to, part, fail), true);
        if (from === undefined || to === undefined) throw outside();
        if (from >= to) {
          throw fail(
            `The slice ${source} marks no items. Its start must be smaller than its end.`,
            start,
          );
        }
        return { path, slice: { from, to } };
      }
      if (part.key === undefined) throw fail(INDEX_HELP, part.at);
      const index = real(wholeNumber(part.key, part, fail), false);
      if (index === undefined) throw outside();
      path.push(index);
      current = items[index];
    } else if (current.kind === 'dict') {
      if (part.slice) throw fail("A dictionary has no slices. Mark a key, like ['ana'].", part.at);
      if (part.key === undefined) throw fail(KEY_HELP, part.at);
      const wanted = keyOf(part.key);
      const row = current.entries.findIndex((entry) => keyOf(entry.key) === wanted);
      if (row < 0) throw fail(`The mark ${part.key.source} is not a key of the dictionary.`, start);
      path.push(row);
      current = current.entries[row].value;
    } else {
      throw fail(
        `The item ${current.source} is not a list, a tuple or a dictionary, so nothing inside it can be marked.`,
        start,
      );
    }
  }
  return { path };
}

// The marks of a mark= line one by one, separated by ;. top is the list or dictionary of the step.
function readMarks(entry: FileLine, file: string, top: PyValue): Mark[] {
  const { rest, column } = afterEquals(entry);
  const fail: Fail = (reason, offset) => new DeckError(file, entry.line, column + offset, reason);
  const spaces = (from: number) => from + (/^[ \t]*/.exec(rest.slice(from))?.[0].length ?? 0);
  const example = top.kind === 'dict' ? "['ana']" : '[1]';
  const what = top.kind === 'dict' ? 'key' : 'index';

  const marks: Mark[] = [];
  let pos = spaces(0);
  if (pos >= rest.length) {
    throw fail(`mark= needs at least one ${what} between brackets, like mark=${example}.`, 0);
  }
  for (;;) {
    if (rest[pos] !== '[') {
      throw fail(`A mark is written between brackets, like mark=${example}.`, pos);
    }
    const markStart = pos;
    const parts: Part[] = [];
    while (rest[pos] === '[') {
      const [part, end] = readPart(rest, pos, fail);
      parts.push(part);
      pos = end;
    }
    marks.push(resolveMark(parts, top, rest.slice(markStart, pos), markStart, fail));
    pos = spaces(pos);
    if (pos >= rest.length) return marks;
    if (rest[pos] !== ';') throw fail('Expected ; between marks.', pos);
    pos = spaces(pos + 1);
    if (pos >= rest.length) throw fail('A mark is missing after ;.', pos);
  }
}

// A mark= line of a list diagram: one or more index expressions such as [1], [0:2] or [0][1],
// separated by ;. items is the list that the marks point into. A mark may go inside lists, tuples
// and dictionaries.
export function readListMarks(entry: FileLine, file: string, items: PyValue[]): Mark[] {
  return readMarks(entry, file, { kind: 'list', source: '', items });
}

// A mark= line of a dictionary: one or more keys such as ['ana'], separated by ;, each optionally
// followed by more brackets that go inside the value of that key.
export function readDictMarks(
  entry: FileLine,
  file: string,
  entries: { key: PyValue; value: PyValue }[],
): Mark[] {
  return readMarks(entry, file, { kind: 'dict', source: '', entries });
}
