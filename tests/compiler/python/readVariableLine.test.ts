// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readVariableLine, readVariableLines } from '../../../src/compiler/python/readVariableLine';
import { errorFrom, position } from '../../helpers/markdown';
import { int, items, text } from '../../helpers/values';

const at = (...texts: string[]) => texts.map((line, index) => ({ text: line, line: index + 10 }));
const one = (line: string, indent = 0) => readVariableLine(at(line)[0], 'a.md', indent);

describe('readVariableLine', () => {
  it('reads the name and the value', () => {
    expect(one('total=0')).toEqual({ name: 'total', value: int('0') });
  });

  it('splits at the first =, so the value may hold more', () => {
    expect(one('s="a=b"')).toEqual({ name: 's', value: text('"a=b"', 'a=b') });
  });

  it('ignores spaces around the name and the value', () => {
    expect(one('  n  =  [1]  ')).toEqual({ name: 'n', value: items('list', '[1]', [int('1')]) });
  });

  it('accepts names with accents and underscores', () => {
    expect(one('número_1=1').name).toBe('número_1');
  });

  it('reads a line indented by the given number of spaces', () => {
    expect(one('  n=3', 2)).toEqual({ name: 'n', value: int('3') });
  });

  it('rejects a line with no =, at its line', () => {
    const error = errorFrom(() => one('total'));

    expect(error.reason).toBe('A variable must be written name=value, with both a name and a value.');
    expect(position(error)).toEqual([10, 1]);
  });

  it('rejects a line with no name or no value', () => {
    expect(errorFrom(() => one('=3')).reason).toContain('A variable must be written name=value');
    expect(errorFrom(() => one('x=')).reason).toContain('A variable must be written name=value');
    expect(errorFrom(() => one('x=   ')).reason).toContain('A variable must be written name=value');
  });

  it.each(['1a', 'a b', 'a-b', 'a.b', 'a[0]'])('rejects the name %s', (name) => {
    const error = errorFrom(() => one(`${name}=1`));

    expect(error.reason).toBe(
      `"${name}" is not a valid variable name. Use letters, numbers and _, and do not start with a number.`,
    );
    expect(position(error)).toEqual([10, 1]);
  });

  it('puts a name error after the indentation', () => {
    expect(position(errorFrom(() => one('  1a=1', 2)))).toEqual([10, 3]);
  });

  it('puts an error inside the value at the exact column', () => {
    const error = errorFrom(() => one('total=1 2'));

    expect(error.reason).toBe('Unexpected text after the value: 2.');
    expect(position(error)).toEqual([10, 9]);
  });

  it('counts spaces before the value and the indentation in the column', () => {
    expect(position(errorFrom(() => one('a= 1 2')))).toEqual([10, 6]);
    expect(position(errorFrom(() => one('  n=x', 2)))).toEqual([10, 5]);
  });

  it('rejects a value that is not valid Python', () => {
    expect(errorFrom(() => one('a=oi')).reason).toContain('"oi" is not a valid value');
  });
});

describe('readVariableLines', () => {
  it('reads every line, in order', () => {
    expect(readVariableLines(at('a=1', 'b=2'), 'a.md').map((variable) => variable.name)).toEqual([
      'a',
      'b',
    ]);
  });

  it('reads no lines as no variables', () => {
    expect(readVariableLines([], 'a.md')).toEqual([]);
  });

  it('rejects a name used twice in a step, at the second line', () => {
    const error = errorFrom(() => readVariableLines(at('a=1', 'b=2', 'a=3'), 'a.md'));

    expect(error.reason).toBe('The variable "a" appears twice in this step.');
    expect(position(error)).toEqual([12, 1]);
  });

  it('names the place in the error when it is told', () => {
    const error = errorFrom(() => readVariableLines(at('  n=1', '  n=2'), 'a.md', 2, 'frame'));

    expect(error.reason).toBe('The variable "n" appears twice in this frame.');
    expect(position(error)).toEqual([11, 3]);
  });

  it('reads the indentation of every line', () => {
    expect(readVariableLines(at('  n=1'), 'a.md', 2)[0].name).toBe('n');
  });
});
