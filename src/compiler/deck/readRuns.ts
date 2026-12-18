import type { PhrasingContent } from 'mdast';
import type { Run } from '../../types/slide';
import { errorAt, notSupportedYet } from './nodeHelpers.ts';

type Formatting = Omit<Run, 'text'>;
const PLAIN: Formatting = { bold: false, italic: false, code: false };

// The text of a paragraph, list item or table cell as runs, each with its bold, italic and code flags.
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
      case 'image':
      case 'imageReference':
        throw errorAt(
          file,
          node,
          'Images are not allowed inside text, lists or tables. Put the image in a paragraph of its own.',
        );
      case 'html':
        throw errorAt(file, node, 'Raw HTML is not allowed.');
      case 'textDirective':
        throw errorAt(
          file,
          node,
          'A colon followed by a letter or number is read as a block name. Put a space after the colon, or write \\: with a backslash.',
        );
      default:
        throw notSupportedYet(file, node);
    }
  });
}
