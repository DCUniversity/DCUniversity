// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  containsDict,
  containsSet,
  keyOf,
  PyValueError,
  readPythonValue,
  toDeckError,
  ValueReader,
} from '../../src/compiler/readValue';
import { int, items, scalar, text, valueErrorFrom } from '../helpers/values';

const read = readPythonValue;
const failure = (source: string) => valueErrorFrom(() => read(source));
// The normal form of a text value.
const decoded = (source: string) => (read(source) as { value: string }).value;

describe('readPythonValue: numbers', () => {
  it('reads an integer', () => {
    expect(read('42')).toEqual(int('42'));
  });

  it('reads negative and positive signs, keeping the source and normalizing the value', () => {
    expect(read('-7')).toEqual(int('-7'));
    expect(read('+7')).toEqual(int('+7', '7'));
  });

  it('reads a float, with its normal form', () => {
    expect(read('3.14')).toEqual(scalar('float', '3.14'));
    expect(read('2.50')).toEqual(scalar('float', '2.50', '2.5'));
    expect(read('1e3')).toEqual(scalar('float', '1e3', '1000'));
    expect(read('.5')).toEqual(scalar('float', '.5', '0.5'));
    expect(read('5.')).toEqual(scalar('float', '5.', '5'));
  });

  it('ignores spaces around the value, and keeps the source without them', () => {
    expect(read('  8  ')).toEqual(int('8'));
  });

  it('reads digits separated by single underscores, as Python does', () => {
    expect(read('1_000')).toEqual(int('1_000', '1000'));
    expect(read('-1_0.5_0')).toEqual(scalar('float', '-1_0.5_0', '-10.5'));
    expect(read('1_0e1_0')).toEqual(scalar('float', '1_0e1_0', '100000000000'));
  });

  it('reads hexadecimal, octal and binary whole numbers, with their decimal value', () => {
    expect(read('0x1F')).toEqual(int('0x1F', '31'));
    expect(read('0XfF')).toEqual(int('0XfF', '255'));
    expect(read('0o17')).toEqual(int('0o17', '15'));
    expect(read('0b101')).toEqual(int('0b101', '5'));
    expect(read('-0x10')).toEqual(int('-0x10', '-16'));
    expect(read('0x1_F')).toEqual(int('0x1_F', '31'));
  });

  it('reads a hexadecimal number that holds an e as a whole number, not a float', () => {
    expect(read('0x1E').kind).toBe('int');
  });

  it('reads zero in any spelling, and a decimal with leading zeros', () => {
    expect(read('0')).toEqual(int('0'));
    expect(read('00')).toEqual(int('00', '0'));
    expect(read('-0')).toEqual(int('-0', '0'));
    expect(read('007.5')).toEqual(scalar('float', '007.5', '7.5'));
  });

  it.each(['007', '-012', '12abc', '1.2.3', '1__000', '1_', '0x', '0b2', '0o8', '_1'])(
    'rejects the number %s',
    (source) => {
      expect(failure(source).reason).toMatch(/is not a valid (number|value)/);
    },
  );

  it('says a number with leading zeros is not valid, at the number', () => {
    const error = failure('[1, 007]');

    expect(error.reason).toBe('"007" is not a valid number.');
    expect(error.offset).toBe(4);
  });
});

describe('readPythonValue: text', () => {
  it('reads a string with single or double quotes, decoded', () => {
    expect(read("'oi'")).toEqual(text("'oi'", 'oi'));
    expect(read('"oi"')).toEqual(text('"oi"', 'oi'));
  });

  it('reads an empty string', () => {
    expect(read("''")).toEqual(text("''", ''));
  });

  it('decodes the escapes \\\\ \\\' \\" \\n \\t \\r', () => {
    expect(decoded(String.raw`'a\\b'`)).toBe('a\\b');
    expect(decoded(String.raw`'it\'s'`)).toBe("it's");
    expect(decoded(String.raw`"say \"hi\""`)).toBe('say "hi"');
    expect(decoded(String.raw`'a\nb\tc\r'`)).toBe('a\nb\tc\r');
  });

  it('allows the other quote and accents inside', () => {
    expect(decoded(`"it's"`)).toBe("it's");
    expect(decoded("'olá, mundo'")).toBe('olá, mundo');
  });

  it('rejects a string that is never closed, at its opening quote', () => {
    const error = failure("  'oi");

    expect(error.reason).toBe("The text starting here is never closed. Close it with a ' quote.");
    expect(error.offset).toBe(2);
  });

  it('rejects an escape it does not know, at the backslash', () => {
    const error = failure(String.raw`'a\qb'`);

    expect(error.reason).toBe(
      'The escape \\q is not supported. Use \\\\, \\\', \\", \\a, \\b, \\f, \\n, \\r, \\t, \\v, \\ooo, \\xhh, \\uhhhh or \\Uhhhhhhhh.',
    );
    expect(error.offset).toBe(2);
  });

  it('decodes the other escapes: \\a \\b \\f \\v, octal, \\x, \\u and \\U', () => {
    expect(decoded(String.raw`'\a\b\f\v'`)).toBe('\x07\x08\x0c\x0b');
    expect(decoded(String.raw`'\101\0'`)).toBe('A\0');
    expect(decoded(String.raw`'\x41\u00e9\U0001F600'`)).toBe('Aé😀');
  });

  it('rejects an escape with too few hexadecimal digits, or a code that does not exist', () => {
    expect(failure(String.raw`'\x4'`).reason).toBe('The escape \\x needs two hexadecimal digits, like \\x41.');
    expect(failure(String.raw`'\u12'`).reason).toBe('The escape \\u needs four hexadecimal digits, like \\u00e9.');
    expect(failure(String.raw`'\U00110000'`).reason).toBe('The escape \\U needs eight hexadecimal digits up to 0010FFFF.');
  });

  it('rejects \\N{name}, which needs a table of character names', () => {
    expect(failure(String.raw`'\N{DASH}'`).reason).toBe('The escape \\N{...} is not supported.');
  });

  it('reads text in triple quotes, which may hold quotes of the same kind', () => {
    expect(read("'''oi'''")).toEqual(text("'''oi'''", 'oi'));
    expect(read('"""say "hi" now"""')).toEqual(text('"""say "hi" now"""', 'say "hi" now'));
    expect(read("'''it's'''").kind).toBe('str');
    expect(read("''''''")).toEqual(text("''''''", ''));
  });

  it('rejects text in triple quotes that is never closed, at its start', () => {
    const error = failure("'''oi''");

    expect(error.reason).toBe("The text starting here is never closed. Close it with a ''' quote.");
    expect(error.offset).toBe(0);
  });

  it('reads the prefixes r, u, b, br and rb, in any case', () => {
    expect(read("u'oi'")).toEqual(text("u'oi'", 'oi'));
    expect(read("U'oi'").kind).toBe('str');
    expect(read("r'oi'").kind).toBe('str');
    expect(read("b'oi'").kind).toBe('bytes');
    expect(read("BR'oi'").kind).toBe('bytes');
    expect(read("rB'oi'").kind).toBe('bytes');
  });

  it('keeps backslashes as they are in raw text, and a quote after a backslash does not close it', () => {
    expect(decoded(String.raw`r'C:\dir\new'`)).toBe('C:\\dir\\new');
    expect(decoded(String.raw`r'it\'s'`)).toBe("it\\'s");
    expect(decoded(String.raw`R"a\nb"`)).toBe('a\\nb');
  });

  it('reads bytes with escapes, as characters up to 255', () => {
    expect(decoded(String.raw`b'a\x00\xff'`)).toBe('a\x00\xff');
    expect(decoded(String.raw`b'\101'`)).toBe('A');
  });

  it('rejects bytes with a character that is not ASCII, at that character', () => {
    const error = failure("b'olá'");

    expect(error.reason).toBe('Bytes can only hold ASCII characters.');
    expect(error.offset).toBe(4);
  });

  it('rejects a bytes octal escape above 377', () => {
    expect(failure(String.raw`b'\777'`).reason).toBe('A bytes escape cannot be above \\377 (255).');
  });

  it('rejects an f-string, saying why', () => {
    const error = failure('f"x"');

    expect(error.reason).toBe(
      'An f-string needs to be calculated, and values are never calculated. Write the final text.',
    );
    expect(error.offset).toBe(0);
    expect(failure('rf"x"').reason).toContain('An f-string');
  });

  it('does not treat other prefix combinations as text', () => {
    expect(failure("ub'x'").reason).toContain('is not a valid value');
    expect(failure("bu'x'").reason).toContain('is not a valid value');
  });

  it('joins pieces of text written one after the other, as Python does', () => {
    expect(read("'a' 'b'")).toEqual(text("'a' 'b'", 'ab'));
    expect(read('"a"\t\'b\'  r"\\c"')).toEqual(text('"a"\t\'b\'  r"\\c"', 'ab\\c'));
    expect(read("b'a' b'b'")).toEqual(scalar('bytes', "b'a' b'b'", 'ab'));
  });

  it('joins text inside a list as one item, and does not join across a comma', () => {
    const value = read("['a' 'b', 'c']");

    expect(value.kind === 'list' && value.items.map((item) => (item as { value: string }).value)).toEqual([
      'ab',
      'c',
    ]);
  });

  it('rejects joining text with bytes, at the second piece', () => {
    const error = failure("'a' b'b'");

    expect(error.reason).toBe('Text and bytes cannot be joined.');
    expect(error.offset).toBe(4);
  });
});

describe('readPythonValue: complex numbers', () => {
  it('reads an imaginary number, with its normal form', () => {
    expect(read('1j')).toEqual(scalar('complex', '1j', '1j'));
    expect(read('2.50J')).toEqual(scalar('complex', '2.50J', '2.5j'));
    expect(read('1_0e1j')).toEqual(scalar('complex', '1_0e1j', '100j'));
    expect(read('-3j')).toEqual(scalar('complex', '-3j', '-3j'));
    expect(read('007j').kind).toBe('complex');
  });

  it('rejects the sum 1+2j, because values are never calculated', () => {
    expect(failure('1+2j').reason).toBe('Unexpected text after the value: +2j.');
  });

  it('rejects j after a hexadecimal number', () => {
    expect(failure('0x1j').reason).toContain('is not a valid number');
  });
});

describe('readPythonValue: True, False and None', () => {
  it('reads them', () => {
    expect(read('True')).toEqual(scalar('bool', 'True'));
    expect(read('False')).toEqual(scalar('bool', 'False'));
    expect(read('None')).toEqual(scalar('none', 'None'));
  });

  it('rejects another word, saying what is allowed', () => {
    const error = failure('true');

    expect(error.reason).toBe(
      '"true" is not a valid value. Use a number, text in quotes, True, False, None, a tuple, a list, a set or a dictionary.',
    );
    expect(error.offset).toBe(0);
  });

  it('rejects an expression, because values are never calculated', () => {
    expect(failure('1 + 2').reason).toBe('Unexpected text after the value: + 2.');
    expect(failure('len(x)').reason).toContain('"len" is not a valid value');
  });
});

describe('readPythonValue: tuples', () => {
  it('reads an empty tuple', () => {
    expect(read('()')).toEqual(items('tuple', '()', []));
  });

  it('reads a tuple of several items, with or without a final comma', () => {
    expect(read('(1, 2)')).toEqual(items('tuple', '(1, 2)', [int('1'), int('2')]));
    expect(read('(1, 2,)').kind).toBe('tuple');
  });

  it('reads a tuple of one item when it has a comma', () => {
    expect(read('(1,)')).toEqual(items('tuple', '(1,)', [int('1')]));
  });

  it('rejects one item with no comma, because Python only groups it', () => {
    const error = failure('(1)');

    expect(error.reason).toBe(
      'A tuple with one item needs a comma, like (1,). Without it the parentheses only group the value.',
    );
    expect(error.offset).toBe(0);
  });

  it('rejects a tuple that is never closed', () => {
    expect(failure('(1, 2').reason).toBe('The closing ) is missing.');
  });
});

describe('readPythonValue: lists', () => {
  it('reads an empty list and a list of mixed items', () => {
    expect(read('[]')).toEqual(items('list', '[]', []));
    expect(read("[1, 'a', None]")).toEqual(
      items('list', "[1, 'a', None]", [int('1'), text("'a'", 'a'), scalar('none', 'None')]),
    );
  });

  it('reads nested lists and tuples, with each source', () => {
    const value = read('[[1, 2], (3, 4)]');

    expect(value).toEqual(
      items('list', '[[1, 2], (3, 4)]', [
        items('list', '[1, 2]', [int('1'), int('2')]),
        items('tuple', '(3, 4)', [int('3'), int('4')]),
      ]),
    );
  });

  it('allows a final comma and no spaces', () => {
    expect(read('[1,2,]')).toEqual(items('list', '[1,2,]', [int('1'), int('2')]));
  });

  it('rejects a missing comma, at the place', () => {
    const error = failure('[1 2]');

    expect(error.reason).toBe('Expected "," or "]" here.');
    expect(error.offset).toBe(3);
  });

  it('rejects two commas in a row', () => {
    expect(failure('[1,,2]').reason).toContain('is not a valid value');
  });

  it('rejects a list that is never closed', () => {
    expect(failure('[1, 2').reason).toBe('The closing ] is missing.');
  });
});

describe('readPythonValue: dictionaries', () => {
  it('reads an empty dictionary and one with entries in order', () => {
    expect(read('{}')).toEqual({ kind: 'dict', source: '{}', entries: [] });
    expect(read("{'ana': 8, 'bia': 9}")).toEqual({
      kind: 'dict',
      source: "{'ana': 8, 'bia': 9}",
      entries: [
        { key: text("'ana'", 'ana'), value: int('8') },
        { key: text("'bia'", 'bia'), value: int('9') },
      ],
    });
  });

  it('reads tuples as keys and lists or dictionaries as values', () => {
    const value = read("{(1, 2): [3], 'x': {'y': 1}}");

    expect(value.kind).toBe('dict');
  });

  it('rejects a list or a dictionary as a key, at the key', () => {
    const list = failure('{[1]: 2}');
    const dict = failure('{ {}: 2}');

    expect(list.reason).toBe('A dictionary key cannot be a list, a dictionary or a set.');
    expect(list.offset).toBe(1);
    expect(dict.offset).toBe(2);
  });

  it('rejects a tuple that holds a list as a key', () => {
    expect(failure('{([1], 2): 3}').reason).toBe(
      'A dictionary key cannot be a list, a dictionary or a set.',
    );
  });

  it('rejects a repeated key, at the second one', () => {
    const error = failure("{'a': 1, 'a': 2}");

    expect(error.reason).toBe("The key 'a' appears twice in the dictionary.");
    expect(error.offset).toBe(9);
  });

  it('treats 1 and 1.0 as different keys, because their kinds differ', () => {
    expect(read('{1: 1, 1.0: 2}').kind).toBe('dict');
  });

  it('rejects a key with no value after a first key that had one', () => {
    expect(failure('{1: 2, 3}').reason).toBe('Expected ":" after the key.');
  });

  it('rejects a dictionary that is never closed', () => {
    expect(failure("{'a': 1").reason).toBe('The closing } is missing.');
  });
});

describe('readPythonValue: sets', () => {
  it('reads a set, in the order written', () => {
    expect(read('{1, 2}')).toEqual(items('set', '{1, 2}', [int('1'), int('2')]));
    expect(read("{'a', (1, 2), None,}").kind).toBe('set');
  });

  it('reads a set of one item', () => {
    expect(read('{1}')).toEqual(items('set', '{1}', [int('1')]));
  });

  it('keeps {} as an empty dictionary, as Python does', () => {
    expect(read('{}').kind).toBe('dict');
  });

  it('rejects a repeated item, at the second one', () => {
    const error = failure('{1, 2, 1}');

    expect(error.reason).toBe('The item 1 appears twice in the set.');
    expect(error.offset).toBe(7);
  });

  it('rejects an item that is a list, a dictionary or a set, at the item', () => {
    const error = failure('{1, [2]}');

    expect(error.reason).toBe('A set item cannot be a list, a dictionary or a set.');
    expect(error.offset).toBe(4);
    expect(failure('{{1}}').reason).toBe('A set item cannot be a list, a dictionary or a set.');
  });

  it('rejects a key: value pair after the first item of a set', () => {
    expect(failure('{1, 2: 3}').reason).toBe('A set cannot hold key: value pairs.');
  });

  it('rejects a set that is never closed', () => {
    expect(failure('{1, 2').reason).toBe('The closing } is missing.');
  });

  it('is not allowed as a dictionary key or a tuple inside a key', () => {
    expect(failure('{{1}: 2}').reason).toBe('A dictionary key cannot be a list, a dictionary or a set.');
    expect(failure('{({1},): 2}').reason).toBe('A dictionary key cannot be a list, a dictionary or a set.');
  });
});

describe('readPythonValue: general errors', () => {
  it('rejects an empty text', () => {
    expect(failure('').reason).toBe('A value is missing.');
    expect(failure('   ').reason).toBe('A value is missing.');
  });

  it('rejects text after the value, at that text', () => {
    const error = failure('1 2');

    expect(error.reason).toBe('Unexpected text after the value: 2.');
    expect(error.offset).toBe(2);
  });

  it('throws a PyValueError', () => {
    expect(() => read('?')).toThrow(PyValueError);
  });
});

describe('toDeckError', () => {
  it('puts the problem in the file, at the column of the text plus the offset', () => {
    const error = toDeckError(new PyValueError(3, 'Bad.'), 'a.md', 12, 7);

    expect([error.file, error.line, error.column, error.reason]).toEqual(['a.md', 12, 10, 'Bad.']);
  });
});

describe('ValueReader', () => {
  it('reads one value after another from a starting place', () => {
    const reader = new ValueReader('1, 2', 3);

    expect(reader.readValue()).toEqual(int('2'));
    expect(reader.atEnd()).toBe(true);
  });

  it('peeks at the next character after the spaces, without moving past it', () => {
    const reader = new ValueReader('  x');

    reader.skipSpaces();

    expect(reader.peek()).toBe('x');
    expect(reader.pos).toBe(2);
  });

  it('knows it is at the end when only spaces are left', () => {
    expect(new ValueReader('  ').atEnd()).toBe(true);
    expect(new ValueReader(' 1').atEnd()).toBe(false);
  });

  it('fails with a reason at the current place, or at a given one', () => {
    const reader = new ValueReader('abc', 1);

    expect(valueErrorFrom(() => reader.fail('Nope.')).offset).toBe(1);
    expect(valueErrorFrom(() => reader.fail('Nope.', 2)).offset).toBe(2);
  });
});

describe('keyOf', () => {
  it('is the same for the same value written differently', () => {
    expect(keyOf(read("'a'"))).toBe(keyOf(read('"a"')));
    expect(keyOf(read('2.50'))).toBe(keyOf(read('2.5')));
    expect(keyOf(read('+1'))).toBe(keyOf(read('1')));
    expect(keyOf(read('(1,  2)'))).toBe(keyOf(read('(1,2)')));
  });

  it('differs for different values and for different kinds', () => {
    expect(keyOf(read("'1'"))).not.toBe(keyOf(read('1')));
    expect(keyOf(read('1'))).not.toBe(keyOf(read('1.0')));
    expect(keyOf(read('(1, 2)'))).not.toBe(keyOf(read('(1, 3)')));
    expect(keyOf(read("('a,b',)"))).not.toBe(keyOf(read("('a', 'b')")));
  });
});

describe('containsSet', () => {
  it('is false when there is no set, even with a dictionary', () => {
    expect(containsSet(read('1'))).toBe(false);
    expect(containsSet(read("[1, {'a': 1}]"))).toBe(false);
  });

  it('is true for a set, and for one inside a list, a tuple or a dictionary value', () => {
    expect(containsSet(read('{1}'))).toBe(true);
    expect(containsSet(read('[1, {2}]'))).toBe(true);
    expect(containsSet(read('([{2}],)'))).toBe(true);
    expect(containsSet(read("{'a': {1}}"))).toBe(true);
  });
});

describe('keyOf for the other kinds', () => {
  it('tells text from bytes, and complex from float', () => {
    expect(keyOf(read("'a'"))).not.toBe(keyOf(read("b'a'")));
    expect(keyOf(read('1j'))).not.toBe(keyOf(read('1.0')));
    expect(keyOf(read("'a' 'b'"))).toBe(keyOf(read("'ab'")));
    expect(keyOf(read('0x10'))).toBe(keyOf(read('16')));
  });
});

describe('containsDict', () => {
  it('is false for scalars, lists and tuples without dictionaries', () => {
    expect(containsDict(read('1'))).toBe(false);
    expect(containsDict(read('[1, (2, [3])]'))).toBe(false);
  });

  it('is true for a dictionary, and for one inside a list or a tuple', () => {
    expect(containsDict(read('{}'))).toBe(true);
    expect(containsDict(read('[1, {}]'))).toBe(true);
    expect(containsDict(read('([{}],)'))).toBe(true);
  });
});
