import type { Code } from 'mdast';
import { errorAt } from '../deck/nodeHelpers.ts';

// A text line of a block and the line of the file it is on.
export type FileLine = { text: string; line: number };

// The steps of a block as groups of lines. A blank line separates steps; several count as one,
// and blank lines at the start or the end are ignored. name is the block name, for the error
// when there is no step.
export function stepGroups(node: Code, file: string, name: string): FileLine[][] {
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

  if (groups.length === 0) throw errorAt(file, node, `A ${name} block needs at least one step.`);
  return groups;
}
