import type { Variable } from '../../types/slide';
import { DeckError } from '../errors/DeckError.ts';
import { readPythonValue, PyValueError, toDeckError } from './readValue.ts';
import type { FileLine } from './stepLines.ts';

const NAME = /^[\p{L}_][\p{L}\p{N}_]*$/u;

// One line name=value, split at the first =. indent is how many spaces the line starts with.
// The name must be a valid Python name and the value a valid Python value.
export function readVariableLine(entry: FileLine, file: string, indent = 0): Variable {
  const body = entry.text.slice(indent);
  const at = body.indexOf('=');
  const name = body.slice(0, at).trim();
  const rest = body.slice(at + 1);
  const value = rest.trim();
  if (at < 0 || name === '' || value === '') {
    throw new DeckError(
      file,
      entry.line,
      1,
      'A variable must be written name=value, with both a name and a value.',
    );
  }
  if (!NAME.test(name)) {
    throw new DeckError(
      file,
      entry.line,
      indent + 1,
      `"${name}" is not a valid variable name. Use letters, numbers and _, and do not start with a number.`,
    );
  }
  const leading = rest.length - rest.trimStart().length;
  try {
    return { name, value: readPythonValue(value) };
  } catch (error) {
    if (error instanceof PyValueError) {
      throw toDeckError(error, file, entry.line, indent + at + 1 + leading + 1);
    }
    throw error;
  }
}

// Several variable lines of one step (or frame). A name used twice is an error.
export function readVariableLines(
  lines: FileLine[],
  file: string,
  indent = 0,
  where: 'step' | 'frame' = 'step',
): Variable[] {
  const seen = new Set<string>();
  return lines.map((entry) => {
    const variable = readVariableLine(entry, file, indent);
    if (seen.has(variable.name)) {
      throw new DeckError(
        file,
        entry.line,
        indent + 1,
        `The variable "${variable.name}" appears twice in this ${where}.`,
      );
    }
    seen.add(variable.name);
    return variable;
  });
}
