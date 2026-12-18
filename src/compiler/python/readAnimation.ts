import type { Code } from 'mdast';
import type { Block, DictStep, ListStep, PyValue, StackFrame, StackStep } from '../../types/slide';
import { errorAt } from '../deck/nodeHelpers.ts';
import { DeckError } from '../errors/DeckError.ts';
import { hasDictionary, levels } from './nesting.ts';
import { isMarkLine, readDictMarks, readListMarks } from './readMarks.ts';
import { readVariableLine, readVariableLines } from './readVariableLine.ts';
import { type FileLine, stepGroups } from './stepLines.ts';

type Kind<K extends Block['kind']> = Extract<Block, { kind: K }>;

const NAME = /^[\p{L}_][\p{L}\p{N}_]*$/u;

// A variables block: boxes, one step per blank-line group, each step the full list of variables.
export function readVariablesAnimation(node: Code, file: string): Kind<'variables'> {
  const steps = stepGroups(node, file, 'variables').map((lines) => ({
    variables: readVariableLines(lines, file),
  }));
  return { kind: 'variables', steps };
}

// The first line of a list or dict step (name=value) and its optional mark= line.
// Any other line is an error.
function splitMarkLine(
  lines: FileLine[],
  file: string,
  what: string,
): { first: FileLine; mark?: FileLine } {
  const [first, second, ...extra] = lines;
  if (second !== undefined && (!isMarkLine(second) || extra.length > 0)) {
    const wrong = isMarkLine(second) ? extra[0] : second;
    throw new DeckError(
      file,
      wrong.line,
      1,
      `A step is the ${what} line and, optionally, one mark= line.`,
    );
  }
  return { first, mark: second };
}

// A structure that holds a dictionary can have two levels at most (the dictionary drawn inside a
// cell, or a value drawn inside a row, has no room for more). Lists and tuples alone have no limit.
function checkLevels(value: PyValue, line: FileLine, file: string, rule: string): void {
  const count = levels(value);
  if (hasDictionary(value) && count > 2) {
    throw new DeckError(file, line.line, 1, `${rule} This one has ${count} levels.`);
  }
}

function readListStep(lines: FileLine[], file: string): ListStep {
  const { first, mark } = splitMarkLine(lines, file, 'list');
  if (isMarkLine(first)) {
    throw new DeckError(
      file,
      first.line,
      1,
      'A list cannot be named mark. A step starts with the list: name=[...].',
    );
  }
  const { name, value } = readVariableLine(first, file);
  if (value.kind !== 'list') {
    throw new DeckError(file, first.line, 1, 'A list step needs a list: name=[...].');
  }
  checkLevels(
    value,
    first,
    file,
    'A list diagram that holds a dictionary can have two levels at most, like a list of dictionaries.',
  );
  const marks = mark === undefined ? [] : readListMarks(mark, file, value.items);
  return { name, items: value.items, marks };
}

// A list block: each step is name=[...] and an optional mark= line.
export function readListAnimation(node: Code, file: string): Kind<'listDiagram'> {
  const steps = stepGroups(node, file, 'list').map((lines) => readListStep(lines, file));
  return { kind: 'listDiagram', steps };
}

function readDictStep(lines: FileLine[], file: string): DictStep {
  const { first, mark } = splitMarkLine(lines, file, 'dictionary');
  if (isMarkLine(first)) {
    throw new DeckError(
      file,
      first.line,
      1,
      'A dictionary cannot be named mark. A step starts with the dictionary: name={...}.',
    );
  }
  const { name, value } = readVariableLine(first, file);
  if (value.kind !== 'dict') {
    throw new DeckError(file, first.line, 1, 'A dictionary step needs a dictionary: name={...}.');
  }
  checkLevels(
    value,
    first,
    file,
    'A dictionary diagram can have two levels at most, like a dictionary of lists or of dictionaries.',
  );
  const marks = mark === undefined ? [] : readDictMarks(mark, file, value.entries);
  return { name, entries: value.entries, marks };
}

// A dict block: each step is name={...} and an optional mark= line.
export function readDictAnimation(node: Code, file: string): Kind<'dict'> {
  const steps = stepGroups(node, file, 'dictionary').map((lines) => readDictStep(lines, file));
  return { kind: 'dict', steps };
}

// One step of a stack: frames (name:) with their variables, indented by exactly two spaces.
function readStackStep(lines: FileLine[], file: string): StackStep {
  const frames: { name: string; lines: FileLine[] }[] = [];
  for (const entry of lines) {
    const text = entry.text.trimEnd();
    const current = frames[frames.length - 1];
    const fail = (reason: string) => new DeckError(file, entry.line, 1, reason);
    const beforeFrame = 'A variable must be inside a frame. Write the frame first, like main:.';
    const badIndent = 'A variable inside a frame is indented by exactly two spaces.';

    if (/^\s/.test(text)) {
      if (current === undefined) throw fail(beforeFrame);
      if (!/^ {2}\S/.test(text)) throw fail(badIndent);
      current.lines.push(entry);
    } else if (text.endsWith(':')) {
      const name = text.slice(0, -1).trim();
      if (!NAME.test(name)) {
        throw fail(
          `"${name}" is not a valid frame name. Use letters, numbers and _, and do not start with a number.`,
        );
      }
      frames.push({ name, lines: [] });
    } else if (text.includes('=')) {
      throw fail(current === undefined ? beforeFrame : badIndent);
    } else {
      throw fail('A frame is written as its name followed by a colon, like main:.');
    }
  }
  const result: StackFrame[] = frames.map((frame) => ({
    name: frame.name,
    variables: readVariableLines(frame.lines, file, 2, 'frame'),
  }));
  return { frames: result };
}

// A stack block: each step lists frames (name:) with their variables indented by two spaces.
export function readStackAnimation(node: Code, file: string): Kind<'stack'> {
  const steps = stepGroups(node, file, 'stack').map((lines) => readStackStep(lines, file));
  return { kind: 'stack', steps };
}

const READERS: Record<string, (node: Code, file: string) => Block> = {
  variables: readVariablesAnimation,
  list: readListAnimation,
  dict: readDictAnimation,
  stack: readStackAnimation,
};

// Any animation block, by its name (variables, list, dict or stack). No settings are allowed.
export function readAnimation(node: Code, file: string): Block {
  const lang = node.lang ?? '';
  const reader = READERS[lang];
  if (reader === undefined) throw errorAt(file, node, `"${lang}" is not an animation block.`);
  if (node.meta) throw errorAt(file, node, `A ${lang} block has no settings. Remove "${node.meta}".`);
  return reader(node, file);
}
