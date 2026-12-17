// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { isMarkLine, readDictMarks, readListMarks } from '../../src/compiler/readMarks';
import { readPythonValue } from '../../src/compiler/readValue';
import type { PyValue } from '../../src/types/slide';
import { errorFrom, position } from '../helpers/markdown';
import { text } from '../helpers/values';

const line = (content: string) => ({ text: content, line: 11 });
const listItems = (source: string): PyValue[] => {
  const value = readPythonValue(source);
  if (value.kind !== 'list') throw new Error('not a list');
  return value.items;
};
const marks = (content: string, source = '[10, 20, 30]') =>
  readListMarks(line(content), 'a.md', listItems(source));
const dictEntries = (source: string) => {
  const value = readPythonValue(source);
  if (value.kind !== 'dict') throw new Error('not a dict');
  return value.entries;
};
const keys = (content: string, source = "{'ana': 8, 'bia': 9, 1: 2}") =>
  readDictMarks(line(content), 'a.md', dictEntries(source));

describe('isMarkLine', () => {
  it('is true for a line that starts with mark=', () => {
    expect(isMarkLine(line('mark=[1]'))).toBe(true);
    expect(isMarkLine(line('mark = [1]'))).toBe(true);
    expect(isMarkLine(line('  mark=[1]'))).toBe(true);
  });

  it('is false for other lines, even a name that starts with mark', () => {
    expect(isMarkLine(line('nomes=[1]'))).toBe(false);
    expect(isMarkLine(line('marker=[1]'))).toBe(false);
    expect(isMarkLine(line('mark'))).toBe(false);
  });
});

describe('readListMarks', () => {
  it('reads one index', () => {
    expect(marks('mark=[1]')).toEqual([{ path: [1] }]);
  });

  it('reads a slice, up to but not including the end', () => {
    expect(marks('mark=[0:2]')).toEqual([{ path: [], slice: { from: 0, to: 2 } }]);
  });

  it('reads a slice with no start or no end', () => {
    expect(marks('mark=[:2]')).toEqual([{ path: [], slice: { from: 0, to: 2 } }]);
    expect(marks('mark=[1:]')).toEqual([{ path: [], slice: { from: 1, to: 3 } }]);
    expect(marks('mark=[:]')).toEqual([{ path: [], slice: { from: 0, to: 3 } }]);
  });

  it('reads several marks separated by ;', () => {
    expect(marks('mark=[0]; [2]')).toEqual([{ path: [0] }, { path: [2] }]);
  });

  it('reads an index into a nested list or tuple', () => {
    expect(marks('mark=[0][1]', '[[1, 2], [3, 4]]')).toEqual([{ path: [0, 1] }]);
    expect(marks('mark=[1][0]', '[[1, 2], (3, 4)]')).toEqual([{ path: [1, 0] }]);
  });

  it('reads a slice inside a nested list', () => {
    expect(marks('mark=[1][0:2]', '[[1, 2], [3, 4, 5]]')).toEqual([
      { path: [1], slice: { from: 0, to: 2 } },
    ]);
  });

  it('allows spaces anywhere between the pieces', () => {
    expect(marks('mark = [ 0 : 2 ] ;  [ 2 ]')).toEqual([
      { path: [], slice: { from: 0, to: 2 } },
      { path: [2] },
    ]);
  });

  it('allows a slice that ends at the end of the list, and the last index', () => {
    expect(marks('mark=[0:3]')).toEqual([{ path: [], slice: { from: 0, to: 3 } }]);
    expect(marks('mark=[2]')).toEqual([{ path: [2] }]);
  });

  it('rejects a mark= with nothing after it, after the =', () => {
    const error = errorFrom(() => marks('mark='));

    expect(error.reason).toBe('mark= needs at least one index between brackets, like mark=[1].');
    expect(position(error)).toEqual([11, 6]);
  });

  it('rejects a mark that is not between brackets, at it', () => {
    const error = errorFrom(() => marks('mark=1'));

    expect(error.reason).toBe('A mark is written between brackets, like mark=[1].');
    expect(position(error)).toEqual([11, 6]);
  });

  it('rejects an index that is not a whole number', () => {
    const word = errorFrom(() => marks("mark=['a']"));
    const empty = errorFrom(() => marks('mark=[]'));

    expect(word.reason).toBe('A list index must be a whole number, like [1] or [0:2].');
    expect(position(word)).toEqual([11, 7]);
    expect(empty.reason).toBe('A list index must be a whole number, like [1] or [0:2].');
  });

  it('reads a negative index as counted from the end, like Python, and stores the real index', () => {
    expect(marks('mark=[-1]')).toEqual([{ path: [2] }]);
    expect(marks('mark=[-3]')).toEqual([{ path: [0] }]);
    expect(marks('mark=[-1]; [0]')).toEqual([{ path: [2] }, { path: [0] }]);
  });

  it('reads negative slice bounds, and stores the real bounds', () => {
    expect(marks('mark=[-2:]')).toEqual([{ path: [], slice: { from: 1, to: 3 } }]);
    expect(marks('mark=[:-1]')).toEqual([{ path: [], slice: { from: 0, to: 2 } }]);
    expect(marks('mark=[-3:-1]')).toEqual([{ path: [], slice: { from: 0, to: 2 } }]);
    expect(marks('mark=[1:-1]')).toEqual([{ path: [], slice: { from: 1, to: 2 } }]);
  });

  it('reads negative indexes inside a nested list', () => {
    expect(marks('mark=[-1][-1]', '[[1, 2], [3, 4]]')).toEqual([{ path: [1, 1] }]);
    expect(marks('mark=[-1][-2:]', '[[1, 2], [3, 4]]')).toEqual([
      { path: [1], slice: { from: 0, to: 2 } },
    ]);
  });

  it('rejects a negative index that goes before the first item, naming the valid ones', () => {
    const error = errorFrom(() => marks('mark=[-4]'));

    expect(error.reason).toBe(
      'The mark [-4] is outside the list. The list has 3 items (indexes 0 to 2, or -3 to -1).',
    );
    expect(position(error)).toEqual([11, 6]);
  });

  it('rejects a negative slice bound that goes before the first item', () => {
    expect(errorFrom(() => marks('mark=[-5:]')).reason).toContain('The mark [-5:] is outside the list');
    expect(errorFrom(() => marks('mark=[:-5]')).reason).toContain('The mark [:-5] is outside the list');
  });

  it('rejects a slice made empty by a negative bound', () => {
    const error = errorFrom(() => marks('mark=[2:-1]'));

    expect(error.reason).toBe('The slice [2:-1] marks no items. Its start must be smaller than its end.');
  });

  it('rejects a minus sign with no number after it', () => {
    expect(errorFrom(() => marks('mark=[-]')).reason).toBe(
      'A list index must be a whole number, like [1] or [0:2].',
    );
  });

  it('rejects a mark that is never closed', () => {
    expect(errorFrom(() => marks('mark=[1')).reason).toBe('The closing ] is missing.');
  });

  it('rejects an index outside the list, at its bracket, saying how many items there are', () => {
    const error = errorFrom(() => marks('mark=[0]; [3]'));

    expect(error.reason).toBe(
      'The mark [3] is outside the list. The list has 3 items (indexes 0 to 2, or -3 to -1).',
    );
    expect(position(error)).toEqual([11, 11]);
  });

  it('says "1 item" with the right words for a list of one item', () => {
    const error = errorFrom(() => marks('mark=[1]', '[5]'));

    expect(error.reason).toBe('The mark [1] is outside the list. The list has 1 item (index 0, or -1).');
  });

  it('rejects any mark on an empty list', () => {
    expect(errorFrom(() => marks('mark=[0]', '[]')).reason).toContain('The list has 0 items');
  });

  it('rejects a slice that goes past the end', () => {
    const error = errorFrom(() => marks('mark=[0:5]'));

    expect(error.reason).toBe(
      'The mark [0:5] is outside the list. The list has 3 items (indexes 0 to 2, or -3 to -1).',
    );
  });

  it('rejects a slice that holds no item', () => {
    const same = errorFrom(() => marks('mark=[1:1]'));
    const reversed = errorFrom(() => marks('mark=[2:1]'));

    expect(same.reason).toBe('The slice [1:1] marks no items. Its start must be smaller than its end.');
    expect(reversed.reason).toBe('The slice [2:1] marks no items. Its start must be smaller than its end.');
  });

  it('rejects an index into an item that is not a list or a tuple', () => {
    const error = errorFrom(() => marks('mark=[0][1]', '[5, 6]'));

    expect(error.reason).toBe('The item 5 is not a list or a tuple, so nothing inside it can be marked.');
  });

  it('rejects an index outside a nested list', () => {
    const error = errorFrom(() => marks('mark=[0][2]', '[[1, 2], [3]]'));

    expect(error.reason).toBe(
      'The mark [0][2] is outside the list. The list has 2 items (indexes 0 to 1, or -2 to -1).',
    );
  });

  it('rejects a slice that is not the last part of the mark', () => {
    const error = errorFrom(() => marks('mark=[0:2][0]', '[[1], [2], [3]]'));

    expect(error.reason).toBe('A slice must be the last part of a mark.');
  });

  it('rejects a ; with no mark after it', () => {
    expect(errorFrom(() => marks('mark=[1];')).reason).toBe('A mark is missing after ;.');
  });

  it('rejects text between marks that is not ;', () => {
    const error = errorFrom(() => marks('mark=[1] x'));

    expect(error.reason).toBe('Expected ; between marks.');
    expect(position(error)).toEqual([11, 10]);
  });
});

describe('readDictMarks', () => {
  it('reads one key and several keys, as the values written', () => {
    expect(keys("mark=['ana']")).toEqual([text("'ana'", 'ana')]);
    expect(keys("mark=['ana']; ['bia']")).toEqual([text("'ana'", 'ana'), text("'bia'", 'bia')]);
  });

  it('finds a key written with the other quote, and a number key', () => {
    expect(keys('mark=["ana"]')[0].kind).toBe('str');
    expect(keys('mark=[1]')[0].kind).toBe('int');
  });

  it('reads a tuple key', () => {
    expect(keys('mark=[(1, 2)]', '{(1, 2): 3}')[0].kind).toBe('tuple');
  });

  it('rejects a key that the dictionary does not have, at its bracket', () => {
    const error = errorFrom(() => keys("mark=['caio']"));

    expect(error.reason).toBe("The mark 'caio' is not a key of the dictionary.");
    expect(position(error)).toEqual([11, 6]);
  });

  it('rejects a mark= with nothing after it', () => {
    expect(errorFrom(() => keys('mark=')).reason).toBe(
      "mark= needs at least one key between brackets, like mark=['ana'].",
    );
  });

  it('rejects a mark that is not between brackets', () => {
    expect(errorFrom(() => keys("mark='ana'")).reason).toBe(
      "A mark is written between brackets, like mark=['ana'].",
    );
  });

  it('rejects a value that is not valid, at the exact column', () => {
    const error = errorFrom(() => keys('mark=[ana]'));

    expect(error.reason).toContain('"ana" is not a valid value');
    expect(position(error)).toEqual([11, 7]);
  });

  it('rejects a mark that is never closed', () => {
    expect(errorFrom(() => keys("mark=['ana'")).reason).toBe('The closing ] is missing.');
  });

  it('rejects a ; with no mark after it, and text between marks', () => {
    expect(errorFrom(() => keys("mark=['ana'];")).reason).toBe('A mark is missing after ;.');
    expect(errorFrom(() => keys("mark=['ana'] x")).reason).toBe('Expected ; between marks.');
  });
});
