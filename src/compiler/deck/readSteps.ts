import type { Code } from 'mdast';
import type { CodeStep, StepMode } from '../../types/slide';
import { DeckError } from '../errors/DeckError.ts';
import { readVariableLines } from '../python/readVariableLine.ts';
import { type FileLine, stepGroups } from '../python/stepLines.ts';
import { errorAt } from './nodeHelpers.ts';

// The mode written after "steps" (steps mode=highlight): highlight or reveal. Required.
export function readStepsMode(node: Code, file: string): StepMode {
  let mode: string | undefined;
  for (const setting of (node.meta ?? '').split(/\s+/).filter(Boolean)) {
    const at = setting.indexOf('=');
    if (at < 1) {
      throw errorAt(file, node, `A setting must be written name=value, but found "${setting}".`);
    }
    const name = setting.slice(0, at);
    if (name !== 'mode') {
      throw errorAt(
        file,
        node,
        `The setting "${name}" is not allowed in a steps block. Allowed: mode.`,
      );
    }
    mode = setting.slice(at + 1);
  }
  if (mode === undefined) {
    throw errorAt(file, node, 'A steps block needs a mode: ```steps mode=highlight (or mode=reveal).');
  }
  if (mode !== 'highlight' && mode !== 'reveal') {
    throw errorAt(file, node, `The mode "${mode}" is not allowed. Use highlight or reveal.`);
  }
  return mode;
}

// One step: its first line is the code line number and a colon, the next lines are name=value.
// lineCount is how many lines the code has.
export function readStep(lines: FileLine[], file: string, lineCount: number): CodeStep {
  const [first, ...rest] = lines;
  const match = /^(\d+):$/.exec(first.text.trim());
  if (match === null) {
    throw new DeckError(
      file,
      first.line,
      1,
      'A step must start with the code line number and a colon, for example 2:.',
    );
  }
  const line = Number(match[1]);
  if (line < 1 || line > lineCount) {
    const noun = lineCount === 1 ? 'line' : 'lines';
    throw new DeckError(
      file,
      first.line,
      1,
      `There is no code line ${line}. The code has ${lineCount} ${noun}.`,
    );
  }
  return { line, variables: readVariableLines(rest, file) };
}

// A steps block: the mode, and the steps. A blank line separates steps; several count as one,
// and blank lines at the start or the end are ignored.
export function readSteps(
  node: Code,
  file: string,
  lineCount: number,
): { mode: StepMode; steps: CodeStep[] } {
  const mode = readStepsMode(node, file);
  const groups = stepGroups(node, file, 'steps');
  return { mode, steps: groups.map((group) => readStep(group, file, lineCount)) };
}
