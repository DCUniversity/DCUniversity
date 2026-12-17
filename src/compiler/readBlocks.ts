import type { List, ListItem as MdListItem, PhrasingContent, RootContent } from 'mdast';
import type { Block, ListItem, Run } from '../types/slide';
import { errorAt, notSupportedYet } from './nodeHelpers.ts';

type Formatting = Omit<Run, 'text'>;
const PLAIN: Formatting = { bold: false, italic: false, code: false };

// The text of a paragraph or list item as runs, each with its bold, italic and code flags.
// Links, HTML and any other inline content are errors.
export function readRuns(
  nodes: PhrasingContent[],
  file: string,
  formatting: Formatting = PLAIN,
): Run[] {
  return nodes.flatMap((node): Run[] => {
    switch (node.type) {
      case 'text':
        return [{ text: node.value, ...formatting }];
      case 'inlineCode':
        return [{ text: node.value, ...formatting, code: true }];
      case 'strong':
        return readRuns(node.children, file, { ...formatting, bold: true });
      case 'emphasis':
        return readRuns(node.children, file, { ...formatting, italic: true });
      case 'link':
      case 'linkReference':
        throw errorAt(
          file,
          node,
          'Links are not allowed. Only bold, italics and inline code can be used.',
        );
      case 'html':
        throw errorAt(file, node, 'Raw HTML is not allowed.');
      default:
        throw notSupportedYet(file, node);
    }
  });
}

// One list item: its text, and its sub-items if it holds a sub-list.
// depth is the level of the list that holds the item (1 or 2).
export function readListItem(item: MdListItem, file: string, depth: number): ListItem {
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

// One block of a slide body: a paragraph or a list. Anything else is an error.
export function readBlock(node: RootContent, file: string): Block {
  switch (node.type) {
    case 'paragraph':
      return { kind: 'paragraph', runs: readRuns(node.children, file) };
    case 'list':
      return readList(node, file);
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
