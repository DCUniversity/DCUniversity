// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { stepGroups } from '../../../src/compiler/python/stepLines';
import { codeOf, errorFrom, position } from '../../helpers/markdown';

const block = (content: string) => '```list\n' + content + '\n```';
const groups = (content: string) => stepGroups(codeOf(block(content)), 'a.md', 'list');

describe('stepGroups', () => {
  it('groups the lines of each step, with the line of the file each one is on', () => {
    expect(groups('a=1\nb=2\n\nc=3')).toEqual([
      [
        { text: 'a=1', line: 2 },
        { text: 'b=2', line: 3 },
      ],
      [{ text: 'c=3', line: 5 }],
    ]);
  });

  it('counts several blank lines as one, and ignores blank lines at the start and the end', () => {
    const result = groups('\n\na=1\n\n\n\nb=2\n\n');

    expect(result.map((group) => group.map((entry) => entry.text))).toEqual([['a=1'], ['b=2']]);
  });

  it('treats a line of only spaces as blank', () => {
    expect(groups('a=1\n   \nb=2')).toHaveLength(2);
  });

  it('keeps the indentation of a line', () => {
    expect(groups('main:\n  n=3')[0][1].text).toBe('  n=3');
  });

  it('reads a file saved with Windows line endings', () => {
    const result = stepGroups(codeOf('```list\r\na=1\r\n\r\nb=2\r\n```'), 'a.md', 'list');

    expect(result.map((group) => group[0].text)).toEqual(['a=1', 'b=2']);
  });

  it('fails when there is no step, naming the block, at the block', () => {
    const error = errorFrom(() => groups(''));

    expect(error.reason).toBe('A list block needs at least one step.');
    expect(position(error)).toEqual([1, 1]);
  });
});
