import type { Code, Image, List, Paragraph, Root, RootContent, Table } from 'mdast';
import { markdownTree } from '../../src/compiler/deck/markdownTree';
import type { ContainerDirective } from '../../src/compiler/deck/nodeHelpers';
import { DeckError } from '../../src/compiler/errors/DeckError';

// The Markdown syntax tree of a text, read exactly as the compiler reads it.
export const treeOf = (markdown: string): Root => markdownTree(markdown);

// The first node of a text.
export const firstNode = (markdown: string): RootContent => treeOf(markdown).children[0];

export const paragraphOf = (markdown: string) => firstNode(markdown) as Paragraph;
export const listOf = (markdown: string) => firstNode(markdown) as List;
export const tableOf = (markdown: string) => firstNode(markdown) as Table;
export const codeOf = (markdown: string) => firstNode(markdown) as Code;
// The image of a paragraph that starts with one, such as "![alt](file.svg)".
export const imageOf = (markdown: string) => paragraphOf(markdown).children[0] as Image;
export const blockOf = (markdown: string) => firstNode(markdown) as ContainerDirective;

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
