import type { Heading, Nodes, Root, RootContent } from 'mdast';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import type { Deck, Slide } from '../types/slide';
import { DeckError } from './DeckError.ts';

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

// Rejects an empty deck and anything before the first level 1 heading.
export function checkDeckStart(tree: Root, file: string): void {
  if (tree.children.length === 0) {
    throw new DeckError(file, 1, 1, 'A deck must contain at least one slide.');
  }
  const first = tree.children[0];
  if (first.type !== 'heading' || first.depth !== 1) {
    throw errorAt(
      file,
      first,
      'A deck must start with a level 1 heading (#). Nothing may come before it.',
    );
  }
}

// The title of a slide heading. Rejects level 2 and below, and an empty title.
export function readTitle(heading: Heading, file: string): string {
  if (heading.depth > 1) {
    throw errorAt(
      file,
      heading,
      'Headings of level 2 and below are not allowed inside a slide. Split the slide.',
    );
  }
  const title = textOf(heading).trim();
  if (title === '') throw errorAt(file, heading, 'A slide must have a title.');
  return title;
}

// No paragraph: a section slide. Otherwise the first paragraph is the description.
export function buildSlide(title: string, paragraphs: string[]): Slide {
  if (paragraphs.length === 0) return { kind: 'section', title };
  const [description, ...rest] = paragraphs;
  return { kind: 'normal', title, description, paragraphs: rest };
}

// Reads the Markdown of one deck and returns its slides.
// Every break of a rule throws a DeckError that says where and why.
export function parseDeck(markdown: string, file: string): Deck {
  const tree = unified().use(remarkParse).parse(markdown);
  checkDeckStart(tree, file);

  const slides: Slide[] = [];
  let current = { title: '', paragraphs: [] as string[] };
  for (const node of tree.children) {
    if (node.type === 'heading') {
      const title = readTitle(node, file);
      if (current.title !== '') slides.push(buildSlide(current.title, current.paragraphs));
      current = { title, paragraphs: [] };
    } else if (node.type === 'paragraph') {
      current.paragraphs.push(textOf(node).trim());
    } else {
      throw errorAt(file, node, `This kind of content is not supported yet (${node.type}).`);
    }
  }
  slides.push(buildSlide(current.title, current.paragraphs));
  return { slides };
}
