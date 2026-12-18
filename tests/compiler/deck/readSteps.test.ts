// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readStep, readSteps, readStepsMode } from '../../../src/compiler/deck/readSteps';
import { codeOf, errorFrom, position } from '../../helpers/markdown';
import { int, text } from '../../helpers/values';

const steps = (meta: string, content = '1:') => '```steps' + (meta ? ' ' + meta : '') + '\n' + content + '\n```';
const at = (...texts: string[]) => texts.map((text, index) => ({ text, line: index + 10 }));

describe('readStepsMode', () => {
  it('reads highlight', () => {
    expect(readStepsMode(codeOf(steps('mode=highlight')), 'a.md')).toBe('highlight');
  });

  it('reads reveal', () => {
    expect(readStepsMode(codeOf(steps('mode=reveal')), 'a.md')).toBe('reveal');
  });

  it('rejects a steps block with no mode, at the block', () => {
    const error = errorFrom(() => readStepsMode(codeOf(steps('')), 'a.md'));

    expect(error.reason).toBe('A steps block needs a mode: ```steps mode=highlight (or mode=reveal).');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a mode that is not highlight or reveal', () => {
    const error = errorFrom(() => readStepsMode(codeOf(steps('mode=fast')), 'a.md'));

    expect(error.reason).toBe('The mode "fast" is not allowed. Use highlight or reveal.');
  });

  it('rejects a setting that is not mode', () => {
    const error = errorFrom(() => readStepsMode(codeOf(steps('mode=reveal speed=2')), 'a.md'));

    expect(error.reason).toBe('The setting "speed" is not allowed in a steps block. Allowed: mode.');
  });

  it('rejects a setting written without =', () => {
    const error = errorFrom(() => readStepsMode(codeOf(steps('highlight')), 'a.md'));

    expect(error.reason).toBe('A setting must be written name=value, but found "highlight".');
  });
});

describe('readStep', () => {
  it('reads a step that is only a line number', () => {
    expect(readStep(at('2:'), 'a.md', 3)).toEqual({ line: 2, variables: [] });
  });

  it('reads the variables after the line number, in order', () => {
    expect(readStep(at('2:', 'total=0', 'n=1'), 'a.md', 3)).toEqual({
      line: 2,
      variables: [
        { name: 'total', value: int('0') },
        { name: 'n', value: int('1') },
      ],
    });
  });

  it('splits a variable at the first =, so the value may hold more', () => {
    expect(readStep(at('1:', 's="a=b"'), 'a.md', 1).variables).toEqual([
      { name: 's', value: text('"a=b"', 'a=b') },
    ]);
  });

  it('rejects a variable value that is not valid Python, at its column', () => {
    const error = errorFrom(() => readStep(at('1:', 'x=oi'), 'a.md', 3));

    expect(error.reason).toContain('"oi" is not a valid value');
    expect(position(error)).toEqual([11, 3]);
  });

  it('rejects a variable used twice in a step', () => {
    const error = errorFrom(() => readStep(at('1:', 'x=1', 'x=2'), 'a.md', 3));

    expect(error.reason).toBe('The variable "x" appears twice in this step.');
  });

  it('accepts the last line of the code', () => {
    expect(readStep(at('3:'), 'a.md', 3).line).toBe(3);
  });

  it('rejects a first line that is not a line number and a colon, at that line', () => {
    const error = errorFrom(() => readStep(at('total=0'), 'a.md', 3));

    expect(error.reason).toBe(
      'A step must start with the code line number and a colon, for example 2:.',
    );
    expect(position(error)).toEqual([10, 1]);
  });

  it('rejects text after the colon', () => {
    const error = errorFrom(() => readStep(at('2: x'), 'a.md', 3));

    expect(error.reason).toContain('A step must start with the code line number');
  });

  it('rejects a line that the code does not have', () => {
    const error = errorFrom(() => readStep(at('4:'), 'a.md', 3));

    expect(error.reason).toBe('There is no code line 4. The code has 3 lines.');
    expect(position(error)).toEqual([10, 1]);
  });

  it('rejects line 0', () => {
    const error = errorFrom(() => readStep(at('0:'), 'a.md', 3));

    expect(error.reason).toBe('There is no code line 0. The code has 3 lines.');
  });

  it('rejects a variable with no =, at its line', () => {
    const error = errorFrom(() => readStep(at('1:', 'total'), 'a.md', 3));

    expect(error.reason).toBe('A variable must be written name=value, with both a name and a value.');
    expect(position(error)).toEqual([11, 1]);
  });

  it('rejects a variable with no name or no value', () => {
    const noName = errorFrom(() => readStep(at('1:', '=3'), 'a.md', 3));
    const noValue = errorFrom(() => readStep(at('1:', 'x='), 'a.md', 3));

    expect(noName.reason).toContain('A variable must be written name=value');
    expect(noValue.reason).toContain('A variable must be written name=value');
  });
});

describe('readSteps', () => {
  const stepsOf = (meta: string, content: string, lineCount = 3) =>
    readSteps(codeOf(steps(meta, content)), 'a.md', lineCount);

  it('reads the mode and every step, in order', () => {
    const block = stepsOf('mode=highlight', '1:\ntotal=0\n\n2:\ntotal=0\nn=1\n\n3:');

    expect(block.mode).toBe('highlight');
    expect(block.steps.map((step) => step.line)).toEqual([1, 2, 3]);
    expect(block.steps[0].variables).toEqual([{ name: 'total', value: int('0') }]);
    expect(block.steps[1].variables).toHaveLength(2);
    expect(block.steps[2].variables).toEqual([]);
  });

  it('counts several blank lines as one, and ignores blank lines at the start and the end', () => {
    const block = stepsOf('mode=reveal', '\n\n1:\n\n\n\n2:\n\n');

    expect(block.steps.map((step) => step.line)).toEqual([1, 2]);
  });

  it('reads a file saved with Windows line endings', () => {
    const block = stepsOf('mode=reveal', '1:\r\nx=1\r\n\r\n2:');

    expect(block.steps.map((step) => step.line)).toEqual([1, 2]);
    expect(block.steps[0].variables).toEqual([{ name: 'x', value: int('1') }]);
  });

  it('rejects a block with no step', () => {
    const error = errorFrom(() => stepsOf('mode=reveal', ''));

    expect(error.reason).toBe('A steps block needs at least one step.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('puts an error at the line of the file where it is', () => {
    const error = errorFrom(() => stepsOf('mode=reveal', '1:\n\n\n9:'));

    expect(error.reason).toBe('There is no code line 9. The code has 3 lines.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a step that does not start with a line number, after a blank line', () => {
    const error = errorFrom(() => stepsOf('mode=reveal', '1:\n\nx=1'));

    expect(error.reason).toContain('A step must start with the code line number');
    expect(position(error)).toEqual([4, 1]);
  });

  it('rejects a bad mode before reading the steps', () => {
    const error = errorFrom(() => stepsOf('mode=fast', '1:'));

    expect(error.reason).toContain('The mode "fast" is not allowed');
  });
});
