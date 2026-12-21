import type { Block, CalloutType, Card, Run } from '../../types/slide';
import { type ContainerDirective, errorAt } from './nodeHelpers.ts';
import { readRuns } from './readRuns.ts';

const CALLOUT_TYPES: CalloutType[] = ['tip', 'warning', 'mistake', 'note'];

// Fails on a setting ({name="..."}) that the block does not have.
export function checkSettings(node: ContainerDirective, file: string, allowed: string[]): void {
  const unknown = Object.keys(node.attributes ?? {}).find((key) => !allowed.includes(key));
  if (unknown === undefined) return;
  const rest = allowed.length > 0 ? `Allowed: ${allowed.join(', ')}.` : 'This block has no settings.';
  throw errorAt(
    file,
    node,
    `The setting "${unknown}" is not allowed in a "${node.name}" block. ${rest}`,
  );
}

// Fails when the block has no closing marker. Without this check, an unclosed block
// would silently take in everything after it. source is the whole text of the deck.
export function checkClosed(node: ContainerDirective, file: string, source: string): void {
  const lines = source.slice(node.position?.start.offset, node.position?.end.offset).split(/\r?\n/);
  const opening = (/^:*/.exec(lines[0]) ?? [''])[0].length;
  const last = lines[lines.length - 1].trim();
  if (lines.length > 1 && /^:+$/.test(last) && last.length >= opening) return;
  throw errorAt(
    file,
    node,
    `The "${node.name}" block is never closed. Close it with ::: on its own line.`,
  );
}

// Fails on a label written in brackets (:::name[label]), which no block uses.
export function checkNoLabel(node: ContainerDirective, file: string): void {
  const first = node.children[0];
  if ((first?.data as { directiveLabel?: boolean } | undefined)?.directiveLabel) {
    throw errorAt(file, first, `A label ([...]) is not allowed in a "${node.name}" block.`);
  }
}

// The paragraphs inside a callout or text block. Anything else inside is an error, and so is an empty block.
export function readParagraphs(node: ContainerDirective, file: string): Run[][] {
  checkNoLabel(node, file);
  if (node.children.length === 0) {
    throw errorAt(file, node, `A "${node.name}" block cannot be empty.`);
  }
  return node.children.map((child) => {
    if (child.type !== 'paragraph') {
      throw errorAt(file, child, `A "${node.name}" block can hold only paragraphs.`);
    }
    return readRuns(child.children, file);
  });
}

// A callout: its type (tip, warning, mistake or note) and its paragraphs.
export function readCallout(
  node: ContainerDirective,
  file: string,
  source: string,
): Extract<Block, { kind: 'callout' }> {
  checkClosed(node, file, source);
  checkSettings(node, file, ['type']);
  const type = node.attributes?.type;
  if (type === undefined || type === null || type === '') {
    throw errorAt(file, node, 'A callout needs a type, for example :::callout{type="tip"}.');
  }
  if (!CALLOUT_TYPES.includes(type as CalloutType)) {
    throw errorAt(
      file,
      node,
      `"${type}" is not a callout type. Use ${CALLOUT_TYPES.join(', ').replace(/, ([^,]*)$/, ' or $1')}.`,
    );
  }
  return { kind: 'callout', type: type as CalloutType, paragraphs: readParagraphs(node, file) };
}

// A big text block: one or more paragraphs.
export function readBigText(
  node: ContainerDirective,
  file: string,
  source: string,
): Extract<Block, { kind: 'text' }> {
  checkClosed(node, file, source);
  checkSettings(node, file, []);
  return { kind: 'text', paragraphs: readParagraphs(node, file) };
}

// Most lines an output block can have, so it fits under a code block on a slide.
export const MAX_OUTPUT_LINES = 12;

// An output block: what a program prints, one line per line, read from the source exactly as written.
// A blank line inside is kept (a program can print one); blank lines at the edges are dropped.
export function readOutput(
  node: ContainerDirective,
  file: string,
  source: string,
): Extract<Block, { kind: 'output' }> {
  checkClosed(node, file, source);
  checkSettings(node, file, []);
  checkNoLabel(node, file);
  const written = source.slice(node.position?.start.offset, node.position?.end.offset).split(/\r?\n/);
  const lines = written.slice(1, -1);
  while (lines.length > 0 && lines[0].trim() === '') lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === '') lines.pop();
  if (lines.length === 0) {
    throw errorAt(file, node, 'An "output" block needs at least one line.');
  }
  if (lines.length > MAX_OUTPUT_LINES) {
    throw errorAt(
      file,
      node,
      `An "output" block can have at most ${MAX_OUTPUT_LINES} lines, and this one has ${lines.length}.`,
    );
  }
  return { kind: 'output', lines };
}

// One card: its values are the lines between its markers, read from the source exactly as written.
export function readCard(node: ContainerDirective, file: string, source: string): Card {
  checkClosed(node, file, source);
  checkSettings(node, file, ['name', 'code']);
  checkNoLabel(node, file);
  const lines = source.slice(node.position?.start.offset, node.position?.end.offset).split(/\r?\n/);
  const values = lines.slice(1, -1).filter((line) => line.trim() !== '');
  if (values.length === 0) throw errorAt(file, node, 'A card needs at least one value.');

  const card: Card = { values };
  if (node.attributes?.name) card.name = node.attributes.name;
  if (node.attributes?.code) card.code = node.attributes.code;
  return card;
}

// A cards block: one or more card blocks, nothing else.
export function readCards(
  node: ContainerDirective,
  file: string,
  source: string,
): Extract<Block, { kind: 'cards' }> {
  checkClosed(node, file, source);
  checkSettings(node, file, []);
  checkNoLabel(node, file);
  if (node.children.length === 0) throw errorAt(file, node, 'A cards block needs at least one card.');

  const cards = node.children.map((child) => {
    if (child.type !== 'containerDirective' || child.name !== 'card') {
      throw errorAt(file, child, 'A cards block can hold only card blocks.');
    }
    return readCard(child, file, source);
  });
  return { kind: 'cards', cards };
}

// One marked block (:::name): callout, text, cards or output. A card outside cards, or any other name, is an error.
export function readMarkedBlock(node: ContainerDirective, file: string, source: string): Block {
  switch (node.name) {
    case 'callout':
      return readCallout(node, file, source);
    case 'text':
      return readBigText(node, file, source);
    case 'cards':
      return readCards(node, file, source);
    case 'output':
      return readOutput(node, file, source);
    case 'card':
      throw errorAt(file, node, 'A card must be inside a cards block.');
    default:
      throw errorAt(
        file,
        node,
        `The block "${node.name}" is not in the catalog. The blocks are: cards, callout, text, output.`,
      );
  }
}
