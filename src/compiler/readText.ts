import { PyValueError } from './PyValueError.ts';

// A prefix of Python text: r, u, b, br, rb, f, fr or rf, in any case, followed by a quote.
// Matches an empty prefix when the quote comes right away.
const PREFIX = /(?:[bB][rR]?|[rR][bBfF]?|[fF][rR]?|[uU])?(?=['"])/y;

const SIMPLE: Record<string, string> = {
  '\\': '\\',
  "'": "'",
  '"': '"',
  a: '\x07',
  b: '\b',
  f: '\f',
  n: '\n',
  r: '\r',
  t: '\t',
  v: '\v',
};
const ESCAPE_HELP = `Use \\\\, \\', \\", \\a, \\b, \\f, \\n, \\r, \\t, \\v, \\ooo, \\xhh, \\uhhhh or \\Uhhhhhhhh.`;

// The prefix (maybe empty) of a piece of text that starts at the position, or null when no
// piece of text starts there.
export function stringPrefix(text: string, at: number): string | null {
  PREFIX.lastIndex = at;
  return PREFIX.exec(text)?.[0] ?? null;
}

// One escape starting at the backslash: the characters it stands for and how long it is.
function readEscape(text: string, at: number, bytes: boolean): { text: string; length: number } {
  const next = text[at + 1];
  if (next !== undefined && SIMPLE[next] !== undefined) return { text: SIMPLE[next], length: 2 };

  const octal = next === undefined ? null : /^[0-7]{1,3}/.exec(text.slice(at + 1));
  if (octal !== null) {
    const code = parseInt(octal[0], 8);
    if (bytes && code > 255) {
      throw new PyValueError(at, 'A bytes escape cannot be above \\377 (255).');
    }
    return { text: String.fromCharCode(code), length: 1 + octal[0].length };
  }

  const hex = (count: number, message: string) => {
    const digits = text.slice(at + 2, at + 2 + count);
    const code = parseInt(digits, 16);
    if (digits.length !== count || !/^[0-9a-fA-F]+$/.test(digits) || code > 0x10ffff) {
      throw new PyValueError(at, message);
    }
    return { text: String.fromCodePoint(code), length: 2 + count };
  };
  if (next === 'x') return hex(2, 'The escape \\x needs two hexadecimal digits, like \\x41.');
  if (next === 'u' && !bytes) {
    return hex(4, 'The escape \\u needs four hexadecimal digits, like \\u00e9.');
  }
  if (next === 'U' && !bytes) {
    return hex(8, 'The escape \\U needs eight hexadecimal digits up to 0010FFFF.');
  }
  if (next === 'N' && !bytes) throw new PyValueError(at, 'The escape \\N{...} is not supported.');
  throw new PyValueError(at, `The escape \\${next ?? ''} is not supported. ${ESCAPE_HELP}`);
}

// One piece of text starting at the position, with its prefix, in single or triple quotes.
// Returns what it holds (escapes decoded unless it is raw), whether it is bytes, and where it ends.
// An f-string is an error: it has to be calculated, and values never are.
export function readTextLiteral(
  text: string,
  at: number,
): { value: string; bytes: boolean; end: number } {
  const prefix = stringPrefix(text, at) ?? '';
  const lower = prefix.toLowerCase();
  if (lower.includes('f')) {
    throw new PyValueError(
      at,
      'An f-string needs to be calculated, and values are never calculated. Write the final text.',
    );
  }
  const raw = lower.includes('r');
  const bytes = lower.includes('b');
  const quotePos = at + prefix.length;
  const quote = text[quotePos];
  const closing = text.startsWith(quote.repeat(3), quotePos) ? quote.repeat(3) : quote;
  const unclosed = () =>
    new PyValueError(at, `The text starting here is never closed. Close it with a ${closing} quote.`);

  let value = '';
  let i = quotePos + closing.length;
  for (;;) {
    if (text.startsWith(closing, i)) return { value, bytes, end: i + closing.length };
    const char = text[i];
    if (char === undefined || (closing.length === 1 && char === '\n')) throw unclosed();
    if (char === '\\') {
      if (raw) {
        // In raw text the backslash stays, and it still keeps the next character from closing the text.
        const next = text[i + 1];
        if (next === undefined) throw unclosed();
        value += char + next;
        i += 2;
      } else {
        const escape = readEscape(text, i, bytes);
        value += escape.text;
        i += escape.length;
      }
      continue;
    }
    if (bytes && char.charCodeAt(0) > 127) {
      throw new PyValueError(i, 'Bytes can only hold ASCII characters.');
    }
    value += char;
    i += 1;
  }
}
