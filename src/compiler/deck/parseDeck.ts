import type { Heading, Root, RootContent } from 'mdast';
import type { Block, Deck, Slide } from '../../types/slide';
import { type ImageFinder, noImages } from '../content/findImage.ts';
import { DeckError } from '../errors/DeckError.ts';
import { markdownTree } from './markdownTree.ts';
import { errorAt, textOf } from './nodeHelpers.ts';
import { readBody } from './readBlocks.ts';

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

// Cuts the deck into slides: each heading with the nodes that follow it, up to the next heading.
export function splitSlides(tree: Root): { heading: Heading; nodes: RootContent[] }[] {
  const slides: { heading: Heading; nodes: RootContent[] }[] = [];
  for (const node of tree.children) {
    if (node.type === 'heading') slides.push({ heading: node, nodes: [] });
    else slides[slides.length - 1]?.nodes.push(node);
  }
  return slides;
}

// No body: a section slide. Otherwise a first paragraph is the description, the rest is the body.
export function buildSlide(title: string, body: Block[]): Slide {
  if (body.length === 0) return { kind: 'section', title };
  const [first, ...rest] = body;
  if (first.kind === 'paragraph') {
    return { kind: 'normal', title, description: first.runs, body: rest };
  }
  return { kind: 'normal', title, body };
}

// Reads the Markdown of one deck and returns its slides.
// Every break of a rule throws a DeckError that says where and why.
export function parseDeck(markdown: string, file: string, find: ImageFinder = noImages): Deck {
  const tree = markdownTree(markdown);
  checkDeckStart(tree, file);

  // One slide after another, the title before the body, so the first error of the file comes first.
  const slides = splitSlides(tree).map(({ heading, nodes }) =>
    buildSlide(readTitle(heading, file), readBody(nodes, file, markdown, find)),
  );
  return { slides };
}
