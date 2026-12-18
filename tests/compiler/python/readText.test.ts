// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readTextLiteral, stringPrefix } from '../../../src/compiler/python/readText';
import { valueErrorFrom } from '../../helpers/values';

describe('stringPrefix', () => {
  it('is empty when the quote comes right away', () => {
    expect(stringPrefix("'a'", 0)).toBe('');
    expect(stringPrefix('"a"', 0)).toBe('');
  });

  it.each(['r', 'u', 'b', 'f', 'br', 'rb', 'fr', 'rf', 'R', 'BR', 'rB'])('finds the prefix %s', (prefix) => {
    expect(stringPrefix(`${prefix}'a'`, 0)).toBe(prefix);
  });

  it('looks at the given position', () => {
    expect(stringPrefix("x = b'a'", 4)).toBe('b');
  });

  it.each(["ub'a'", "bu'a'", "rr'a'", "bb'a'", 'True', "12'a'", "('a')", ''])(
    'finds no text at the start of %j',
    (source) => {
      expect(stringPrefix(source, 0)).toBeNull();
    },
  );

  it('finds no text when a word has no quote after it', () => {
    expect(stringPrefix('bar', 0)).toBeNull();
  });
});

describe('readTextLiteral', () => {
  it('reads the text, whether it is bytes, and where it ends', () => {
    expect(readTextLiteral("xx'oi'yy", 2)).toEqual({ value: 'oi', bytes: false, end: 6 });
    expect(readTextLiteral("b'oi'", 0)).toEqual({ value: 'oi', bytes: true, end: 5 });
  });

  it('reads triple quotes, ending at the closing three', () => {
    expect(readTextLiteral("'''a'b'''x", 0)).toEqual({ value: "a'b", bytes: false, end: 9 });
  });

  it('fails with an offset in the whole text', () => {
    expect(valueErrorFrom(() => readTextLiteral("x 'oi", 2)).offset).toBe(2);
  });

  it('stops at a line break in text with one quote', () => {
    expect(valueErrorFrom(() => readTextLiteral("'a\nb'", 0)).reason).toContain('never closed');
  });
});
