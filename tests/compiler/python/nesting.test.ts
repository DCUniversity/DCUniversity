// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { hasDictionary, levels } from '../../../src/compiler/python/nesting';
import { readPythonValue } from '../../../src/compiler/python/readValue';

const read = readPythonValue;

describe('levels', () => {
  it('is 0 for a value that holds nothing', () => {
    expect(levels(read('1'))).toBe(0);
    expect(levels(read("'oi'"))).toBe(0);
    expect(levels(read('None'))).toBe(0);
  });

  it('is 1 for a list, a tuple, a set or a dictionary of plain values, or an empty one', () => {
    expect(levels(read('[1, 2]'))).toBe(1);
    expect(levels(read('(1, 2)'))).toBe(1);
    expect(levels(read('{1, 2}'))).toBe(1);
    expect(levels(read("{'a': 1}"))).toBe(1);
    expect(levels(read('[]'))).toBe(1);
  });

  it('counts a list inside a list, so a 3x3 matrix is 2 and a cube is 3', () => {
    expect(levels(read('[[1, 2, 3], [4, 5, 6], [7, 8, 9]]'))).toBe(2);
    expect(levels(read('[[[1, 2], [3, 4]], [[5, 6], [7, 8]]]'))).toBe(3);
  });

  it('counts the deepest item, wherever it is', () => {
    expect(levels(read('[1, [2], [[3]]]'))).toBe(3);
  });

  it('counts the values of a dictionary, but not its keys', () => {
    expect(levels(read("{'ana': [8, 9]}"))).toBe(2);
    expect(levels(read("{'ana': {'nota': 8}}"))).toBe(2);
    expect(levels(read('{(1, (2, 3)): 4}'))).toBe(1);
  });
});

describe('hasDictionary', () => {
  it('is false when there is no dictionary', () => {
    expect(hasDictionary(read('[[1, 2], (3, {4})]'))).toBe(false);
  });

  it('is true for a dictionary, and for one anywhere inside a list, a tuple or a dictionary', () => {
    expect(hasDictionary(read('{}'))).toBe(true);
    expect(hasDictionary(read("[1, {'a': 1}]"))).toBe(true);
    expect(hasDictionary(read('([{}],)'))).toBe(true);
    expect(hasDictionary(read("{'a': [1]}"))).toBe(true);
  });
});
