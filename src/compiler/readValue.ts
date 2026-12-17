import type { PyValue } from '../types/slide';
import { PyValueError } from './PyValueError.ts';
import { readTextLiteral, stringPrefix } from './readText.ts';

export { PyValueError, toDeckError } from './PyValueError.ts';

// Python number forms: decimal whole and decimal numbers (digits may be separated by single
// underscores), with an optional exponent and an optional j (imaginary), and 0x (hex), 0o (octal)
// and 0b (binary) whole numbers.
const DIGITS = '\\d(?:_?\\d)*';
const NUMBER = new RegExp(
  '[+-]?(?:0[xX](?:_?[0-9a-fA-F])+|0[oO](?:_?[0-7])+|0[bB](?:_?[01])+|' +
    `(?:${DIGITS}\\.(?:${DIGITS})?|\\.${DIGITS}|${DIGITS})(?:[eE][+-]?${DIGITS})?[jJ]?)`,
  'y',
);
const OTHER_BASE = /^[+-]?0[xXoObB]/;
const WORD = /[\p{L}_][\p{L}\p{N}_]*/uy;
const CLOSERS: Record<string, string> = { '(': ')', '[': ']', '{': '}' };

// A value that can be a dictionary key or a set item: not a list, a dictionary or a set.
function isHashable(value: PyValue): boolean {
  if (value.kind === 'list' || value.kind === 'dict' || value.kind === 'set') return false;
  if (value.kind === 'tuple') return value.items.every(isHashable);
  return true;
}

// Reads Python values from a text, one after another (the marks of animations use it too).
export class ValueReader {
  pos: number;
  constructor(
    readonly text: string,
    start = 0,
  ) {
    this.pos = start;
  }

  skipSpaces(): void {
    while (this.text[this.pos] === ' ' || this.text[this.pos] === '\t') this.pos++;
  }

  // The next character after any spaces, or undefined at the end. Moves past the spaces only.
  peek(): string | undefined {
    this.skipSpaces();
    return this.text[this.pos];
  }

  atEnd(): boolean {
    return this.peek() === undefined;
  }

  fail(reason: string, offset = this.pos): never {
    throw new PyValueError(offset, reason);
  }

  // One value: a number, text, True, False, None, a tuple, a list, a set or a dictionary.
  readValue(): PyValue {
    const start = (this.skipSpaces(), this.pos);
    const char = this.text[start];
    if (char === undefined) return this.fail('A value is missing.');
    if (stringPrefix(this.text, start) !== null) return this.readText(start);
    if (/[+\-.\d]/.test(char)) return this.readNumber(start);
    if (char === '(' || char === '[') return this.readSequence(start, char);
    if (char === '{') return this.readBraces(start);
    return this.readWord(start);
  }

  private source(start: number): string {
    return this.text.slice(start, this.pos);
  }

  private readNumber(start: number): PyValue {
    NUMBER.lastIndex = start;
    const match = NUMBER.exec(this.text);
    const end = match === null ? start : start + match[0].length;
    const rest = /^[\w.]*/.exec(this.text.slice(end))?.[0] ?? '';
    const source = match?.[0] ?? '';
    const digits = source.replace(/_/g, '');
    const otherBase = OTHER_BASE.test(source);
    const imaginary = !otherBase && /[jJ]$/.test(digits);
    const isFloat = !otherBase && !imaginary && /[.eE]/.test(digits);
    // Python does not allow leading zeros in a decimal whole number: 007 is an error, 0 and 00 are not.
    const plainInt = !otherBase && !imaginary && !isFloat;
    const leadingZero = plainInt && /^[+-]?0+\d/.test(digits) && !/^[+-]?0+$/.test(digits);
    if (match === null || rest !== '' || leadingZero) {
      this.pos = end + rest.length;
      return this.fail(`"${this.source(start)}" is not a valid number.`, start);
    }
    this.pos = end;
    if (imaginary) {
      return { kind: 'complex', source, value: `${Number(digits.slice(0, -1))}j` };
    }
    if (isFloat) return { kind: 'float', source, value: String(Number(digits)) };
    const negative = digits.startsWith('-');
    const whole = BigInt(digits.replace(/^[+-]/, ''));
    return { kind: 'int', source, value: (negative ? -whole : whole).toString() };
  }

  // Text or bytes: one piece, or several written one after the other, which Python joins.
  private readText(start: number): PyValue {
    let bytes: boolean | undefined;
    let value = '';
    let at = start;
    let end = start;
    while (at !== -1) {
      const piece = readTextLiteral(this.text, at);
      if (bytes !== undefined && bytes !== piece.bytes) {
        return this.fail('Text and bytes cannot be joined.', at);
      }
      bytes = piece.bytes;
      value += piece.value;
      end = piece.end;
      // Another piece after only spaces joins this one; the spaces after the last piece do not belong to it.
      const spaces = /^[ \t]*/.exec(this.text.slice(end))?.[0].length ?? 0;
      at = stringPrefix(this.text, end + spaces) === null ? -1 : end + spaces;
    }
    this.pos = end;
    return { kind: bytes ? 'bytes' : 'str', source: this.source(start), value };
  }

  private readWord(start: number): PyValue {
    WORD.lastIndex = start;
    const match = WORD.exec(this.text);
    const word = match?.[0];
    if (word === 'True' || word === 'False') {
      this.pos = start + word.length;
      return { kind: 'bool', source: word, value: word };
    }
    if (word === 'None') {
      this.pos = start + word.length;
      return { kind: 'none', source: word, value: word };
    }
    return this.fail(
      `"${word ?? this.text[start]}" is not a valid value. Use a number, text in quotes, True, False, None, a tuple, a list, a set or a dictionary.`,
      start,
    );
  }

  // Items separated by commas up to the closing character; a final comma is allowed.
  private readItems(close: string, readItem: () => void): boolean {
    let sawComma = false;
    this.pos++; // the opening character
    for (;;) {
      if (this.peek() === undefined) return this.fail(`The closing ${close} is missing.`);
      if (this.peek() === close) break;
      readItem();
      if (this.peek() === ',') {
        this.pos++;
        sawComma = true;
        continue;
      }
      if (this.peek() === close) break;
      if (this.peek() === undefined) return this.fail(`The closing ${close} is missing.`);
      return this.fail(`Expected "," or "${close}" here.`);
    }
    this.pos++; // the closing character
    return sawComma;
  }

  private readSequence(start: number, open: string): PyValue {
    const items: PyValue[] = [];
    const sawComma = this.readItems(CLOSERS[open], () => items.push(this.readValue()));
    const source = this.source(start);
    if (open === '[') return { kind: 'list', source, items };
    // A tuple of one item needs its comma; without it Python only groups the value.
    if (items.length === 1 && !sawComma) {
      return this.fail(
        'A tuple with one item needs a comma, like (1,). Without it the parentheses only group the value.',
        start,
      );
    }
    return { kind: 'tuple', source, items };
  }

  // Curly braces: a dictionary ({} is an empty one, as in Python) or a set, which is told apart
  // by whether the first item is followed by a colon.
  private readBraces(start: number): PyValue {
    const entries: { key: PyValue; value: PyValue }[] = [];
    const items: PyValue[] = [];
    const seen = new Set<string>();
    let isSet: boolean | undefined;
    this.readItems('}', () => {
      this.skipSpaces();
      const itemStart = this.pos;
      const item = this.readValue();
      if (isSet === undefined) isSet = this.peek() !== ':';
      if (!isHashable(item)) {
        this.fail(
          `A ${isSet ? 'set item' : 'dictionary key'} cannot be a list, a dictionary or a set.`,
          itemStart,
        );
      }
      if (isSet) {
        if (this.peek() === ':') this.fail('A set cannot hold key: value pairs.');
        if (seen.has(keyOf(item))) {
          this.fail(`The item ${item.source} appears twice in the set.`, itemStart);
        }
        seen.add(keyOf(item));
        items.push(item);
        return;
      }
      if (this.peek() !== ':') this.fail('Expected ":" after the key.');
      this.pos++;
      const value = this.readValue();
      if (seen.has(keyOf(item))) {
        this.fail(`The key ${item.source} appears twice in the dictionary.`, itemStart);
      }
      seen.add(keyOf(item));
      entries.push({ key: item, value });
    });
    const source = this.source(start);
    return isSet ? { kind: 'set', source, items } : { kind: 'dict', source, entries };
  }
}

// The whole text as one Python value. Anything after the value is an error.
export function readPythonValue(text: string): PyValue {
  const reader = new ValueReader(text);
  const value = reader.readValue();
  if (!reader.atEnd()) {
    reader.fail(`Unexpected text after the value: ${text.slice(reader.pos).trim()}.`);
  }
  return value;
}

// A text that is the same for two keys that Python would treat as the same (used to find repeated keys).
// 1 and 1.0 are kept apart on purpose: their kinds differ.
export function keyOf(value: PyValue): string {
  const plain = (one: PyValue): unknown => {
    if ('items' in one) return [one.kind, ...one.items.map(plain)];
    if ('entries' in one) return [one.kind, ...one.entries.map((e) => [plain(e.key), plain(e.value)])];
    return [one.kind, one.value];
  };
  return JSON.stringify(plain(value));
}

// True when the value is, or holds anywhere inside it (also inside a dictionary), a set.
export function containsSet(value: PyValue): boolean {
  if (value.kind === 'set') return true;
  if ('items' in value) return value.items.some(containsSet);
  if ('entries' in value) {
    return value.entries.some((entry) => containsSet(entry.key) || containsSet(entry.value));
  }
  return false;
}

// True when the value is, or holds anywhere inside it, a dictionary.
export function containsDict(value: PyValue): boolean {
  if (value.kind === 'dict') return true;
  if ('items' in value) return value.items.some(containsDict);
  return false;
}
