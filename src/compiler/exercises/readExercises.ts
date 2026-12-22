import type { PhrasingContent, RootContent, Table } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import type { ExerciseBlock, ExerciseDocument, ExerciseStart, Problem, Run } from '../../types/exercise';
import { DeckError } from '../errors/DeckError.ts';
import { errorAt, textOf } from '../deck/nodeHelpers.ts';

// Exercise documents use plain Markdown with tables. The marked blocks of decks (remark-directive)
// are not used here, so a text such as "nome:Ana" stays plain text.
function tree(markdown: string) {
  return unified().use(remarkParse).use(remarkGfm).parse(markdown);
}

// The two sections that are for the exercise file and not for the PDF
// (docs/specs/content/exercises-pdf.md).
const START = 'Começo';
const TESTS = 'Testes';

// Reads an exercise document. `file` is only used in the errors, which name the line and column.
export function readExercises(markdown: string, file: string): ExerciseDocument {
  const problems: Problem[] = [];
  // Where the blocks go now: the shown blocks, the Começo section or the Testes section.
  let section: 'shown' | 'start' | 'tests' = 'shown';
  let startNodes: RootContent[] = [];
  let startHeading: RootContent | undefined;

  const closeStart = () => {
    const problem = problems[problems.length - 1];
    if (startHeading !== undefined && problem !== undefined) problem.start = readStart(startHeading, startNodes, file);
    startHeading = undefined;
    startNodes = [];
  };

  for (const node of tree(markdown).children) {
    if (node.type === 'heading' && node.depth <= 2) closeStart();
    if (node.type === 'heading' && node.depth === 1) {
      problems.push({ title: textOf(node), blocks: [], testBlocks: [] });
      section = 'shown';
      continue;
    }
    const problem = problems[problems.length - 1];
    if (problem === undefined) {
      throw errorAt(file, node, 'Content before the first problem title. A problem starts with a level 1 heading ("# Title").');
    }
    if (node.type === 'heading' && node.depth === 2) {
      const name = textOf(node);
      section = name === START ? 'start' : name === TESTS ? 'tests' : 'shown';
      if (section === 'start') {
        startHeading = node;
        continue;
      }
      if (section === 'tests') continue;
    }
    if (section === 'start') startNodes.push(node);
    else if (section === 'tests') problem.testBlocks!.push(readBlock(node, file));
    else problem.blocks.push(readBlock(node, file));
  }
  closeStart();
  return { problems };
}

// The Começo section holds one paragraph (the comment line) or one python block (the code to start
// from). Anything else is an error at the place it is.
function readStart(heading: RootContent, nodes: RootContent[], file: string): ExerciseStart {
  const rule = `The "${START}" section holds one paragraph (a comment line) or one python code block.`;
  if (nodes.length === 0) throw errorAt(file, heading, `${rule} This one is empty.`);
  if (nodes.length > 1) throw errorAt(file, nodes[1], `${rule} This one has more than one block.`);
  const node = nodes[0];
  if (node.type === 'paragraph') return { kind: 'comment', text: textOf(node) };
  if (node.type === 'code' && node.lang === 'python') return { kind: 'code', text: node.value };
  throw errorAt(file, node, rule);
}

function readBlock(node: RootContent, file: string): ExerciseBlock {
  switch (node.type) {
    case 'heading':
      if (node.depth === 2 || node.depth === 3) {
        return { kind: 'heading', level: node.depth, text: textOf(node) };
      }
      throw errorAt(file, node, `A heading of level ${node.depth} is not supported. Use level 1 (problem), 2 (section) or 3 (example).`);
    case 'paragraph':
      return { kind: 'paragraph', runs: readRuns(node.children, file, {}) };
    case 'list':
      return {
        kind: 'list',
        ordered: node.ordered === true,
        items: node.children.map((item) => {
          if (item.children.length !== 1 || item.children[0].type !== 'paragraph') {
            const inner = item.children.find((child) => child.type === 'list');
            if (inner !== undefined) throw errorAt(file, inner, 'A list inside a list is not supported.');
            throw errorAt(file, item, 'A list item must hold one paragraph.');
          }
          return readRuns(item.children[0].children, file, {});
        }),
      };
    case 'code':
      if (node.lang === 'python' || node.lang === 'text') {
        return { kind: 'code', language: node.lang, text: node.value };
      }
      throw errorAt(file, node, 'A code block must be marked python or text.');
    case 'table':
      return readTable(node, file);
    default:
      throw errorAt(file, node, `This kind of content is not supported in an exercise document (${node.type === 'blockquote' ? 'blockquote' : node.type}).`);
  }
}

function readTable(node: Table, file: string): ExerciseBlock {
  const [header, ...rows] = node.children.map((row) =>
    row.children.map((cell) => readRuns(cell.children, file, {})),
  );
  return { kind: 'table', header: header ?? [], rows };
}

type Marks = { bold?: true; italic?: true; code?: true };

// The pieces of a line of text, with their marks. Neighboring pieces with the same marks stay
// separate only when Markdown separated them.
function readRuns(children: PhrasingContent[], file: string, marks: Marks): Run[] {
  return children.flatMap((child): Run[] => {
    switch (child.type) {
      case 'text':
        return [{ text: child.value, ...marks }];
      case 'inlineCode':
        return [{ text: child.value, ...marks, code: true }];
      case 'strong':
        return readRuns(child.children, file, { ...marks, bold: true });
      case 'emphasis':
        return readRuns(child.children, file, { ...marks, italic: true });
      case 'break':
        return [{ text: '\n', ...marks }];
      default:
        throw errorAt(file, child as RootContent, `This kind of text is not supported in an exercise document (${child.type === 'link' ? 'link' : child.type}).`);
    }
  });
}

export { DeckError };
