import type { Code } from 'mdast';
import type { CodeStep, StepMode } from '../types/slide';
import { DeckError } from './DeckError.ts';
import { errorAt } from './nodeHelpers.ts';

// A text line of a block and the line of the file it is on.
type FileLine = { text: string; line: number };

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

// One variable line, name=value, split at the first =.
function readVariable(entry: FileLine, file: string): { name: string; value: string } {
  const at = entry.text.indexOf('=');
  const name = entry.text.slice(0, at).trim();
  const value = entry.text.slice(at + 1).trim();
  if (at < 0 || name === '' || value === '') {
    throw new DeckError(
      file,
      entry.line,
      1,
      'A variable must be written name=value, with both a name and a value.',
    );
  }
  return { name, value };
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
  return { line, variables: rest.map((entry) => readVariable(entry, file)) };
}

// A steps block: the mode, and the steps. A blank line separates steps; several count as one,
// and blank lines at the start or the end are ignored.
export function readSteps(
  node: Code,
  file: string,
  lineCount: number,
): { mode: StepMode; steps: CodeStep[] } {
  const mode = readStepsMode(node, file);
  const firstLine = (node.position?.start.line ?? 1) + 1;
  const groups: FileLine[][] = [];
  let current: FileLine[] = [];
  node.value.split(/\r?\n/).forEach((text, index) => {
    if (text.trim() !== '') {
      current.push({ text, line: firstLine + index });
    } else if (current.length > 0) {
      groups.push(current);
      current = [];
    }
  });
  if (current.length > 0) groups.push(current);

  if (groups.length === 0) throw errorAt(file, node, 'A steps block needs at least one step.');
  return { mode, steps: groups.map((group) => readStep(group, file, lineCount)) };
}
