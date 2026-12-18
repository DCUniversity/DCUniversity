import type { List, ListItem as MdListItem, RootContent } from 'mdast';
import type { Block, ListItem } from '../../types/slide';
import { type ImageFinder, noImages } from '../content/findImage.ts';
import { errorAt, notSupportedYet } from './nodeHelpers.ts';
import { readCodeBlock } from './readCode.ts';
import { readImage } from './readImage.ts';
import { readMarkedBlock } from './readMarkedBlocks.ts';
import { readRuns } from './readRuns.ts';
import { readSteps } from './readSteps.ts';
import { readTable } from './readTable.ts';

// One list item: its text, and its sub-items if it holds a sub-list.
// depth is the level of the list that holds the item (1 or 2).
export function readListItem(item: MdListItem, file: string, depth: number): ListItem {
  if (item.checked !== null && item.checked !== undefined) {
    throw errorAt(file, item, 'A task list item ([ ] or [x]) is not allowed.');
  }
  const [text, subList, ...extra] = item.children;
  if (text === undefined || text.type !== 'paragraph') {
    throw errorAt(file, text ?? item, 'A list item must have text.');
  }
  const notAllowed = 'A list item can hold only its text and one sub-list.';
  if (extra.length > 0) throw errorAt(file, extra[0], notAllowed);
  if (subList !== undefined && subList.type !== 'list') throw errorAt(file, subList, notAllowed);

  const children = subList === undefined ? [] : readList(subList, file, depth + 1).items;
  return { runs: readRuns(text.children, file), children };
}

// A list with its items. A list may have two levels at most.
export function readList(
  list: List,
  file: string,
  depth = 1,
): Extract<Block, { kind: 'list' }> {
  if (depth > 2) throw errorAt(file, list, 'A list can have at most two levels.');
  const items = list.children.map((item) => readListItem(item, file, depth));
  return { kind: 'list', ordered: list.ordered ?? false, items };
}

// One block of a slide body: a paragraph, a list, a table or a marked block. Anything else is an error.
// source is the whole text of the deck, which the card blocks read exactly as written.
export function readBlock(
  node: RootContent,
  file: string,
  source: string,
  find: ImageFinder = noImages,
): Block {
  switch (node.type) {
    case 'paragraph': {
      const only = node.children.length === 1 ? node.children[0] : undefined;
      if (only?.type === 'image') return readImage(only, file, find);
      return { kind: 'paragraph', runs: readRuns(node.children, file) };
    }
    case 'list':
      return readList(node, file);
    case 'table':
      return readTable(node, file);
    case 'code':
      return readCodeBlock(node, file);
    case 'containerDirective':
      return readMarkedBlock(node, file, source);
    case 'leafDirective':
      throw errorAt(
        file,
        node,
        'A line starting with :: is not allowed. Marked blocks open and close with three colons (:::).',
      );
    case 'blockquote':
      throw errorAt(file, node, 'Quotes (>) are not allowed.');
    case 'thematicBreak':
      throw errorAt(file, node, 'Horizontal lines (---) are not allowed.');
    case 'html':
      throw errorAt(file, node, 'Raw HTML, including comments, is not allowed.');
    default:
      throw notSupportedYet(file, node);
  }
}

// The body of one slide: every block in order. A steps block is not a block of its own: it is
// attached to the python block right before it.
export function readBody(
  nodes: RootContent[],
  file: string,
  source: string,
  find: ImageFinder = noImages,
): Block[] {
  const blocks: Block[] = [];
  nodes.forEach((node, index) => {
    if (node.type !== 'code' || node.lang !== 'steps') {
      blocks.push(readBlock(node, file, source, find));
      return;
    }
    const before = nodes[index - 1];
    const block = blocks[blocks.length - 1];
    if (before?.type !== 'code' || before.lang !== 'python' || block?.kind !== 'code' || block.steps) {
      throw errorAt(file, node, 'A steps block must come right after a python block.');
    }
    blocks[blocks.length - 1] = { ...block, steps: readSteps(node, file, block.lines.length) };
  });
  return blocks;
}
