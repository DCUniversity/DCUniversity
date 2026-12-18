import type { Nodes, RootContent } from 'mdast';
import { DeckError } from '../errors/DeckError.ts';

// A marked block (:::name ... :::). The type exists because markdownTree.ts loads remark-directive.
export type ContainerDirective = Extract<RootContent, { type: 'containerDirective' }>;

// A DeckError placed at the start of a node (line 1, column 1 if it has no position).
export function errorAt(file: string, node: RootContent, reason: string): DeckError {
  const start = node.position?.start;
  return new DeckError(file, start?.line ?? 1, start?.column ?? 1, reason);
}

// Plain text of a node: the text of everything inside it, without formatting marks.
export function textOf(node: Nodes): string {
  if ('value' in node) return node.value;
  if ('children' in node) return (node.children as Nodes[]).map(textOf).join('');
  return '';
}

// The error for a kind of content the reader does not handle yet.
export function notSupportedYet(file: string, node: RootContent): DeckError {
  return errorAt(file, node, `This kind of content is not supported yet (${node.type}).`);
}
