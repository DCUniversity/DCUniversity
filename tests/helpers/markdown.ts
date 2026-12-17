import type { List, Paragraph, Root, RootContent } from 'mdast';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { DeckError } from '../../src/compiler/DeckError';

// The Markdown syntax tree of a text.
export const treeOf = (markdown: string): Root => unified().use(remarkParse).parse(markdown);

// The first node of a text.
export const firstNode = (markdown: string): RootContent => treeOf(markdown).children[0];

export const paragraphOf = (markdown: string) => firstNode(markdown) as Paragraph;
export const listOf = (markdown: string) => firstNode(markdown) as List;

// Runs the function and returns the DeckError it throws. Fails if it throws anything else or nothing.
export function errorFrom(run: () => unknown): DeckError {
  try {
    run();
  } catch (error) {
    if (error instanceof DeckError) return error;
    throw error;
  }
  throw new Error('The function was expected to throw a DeckError');
}

// [line, column] of an error.
export const position = (error: DeckError) => [error.line, error.column];
