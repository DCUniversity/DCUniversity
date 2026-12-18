import type { Code } from 'mdast';
import type { Block } from '../../types/slide';
import { readAnimation } from '../python/readAnimation.ts';
import { highlightPython } from './highlightCode.ts';
import { errorAt } from './nodeHelpers.ts';

// Animation blocks are fenced blocks too; readAnimation reads them.
const ANIMATIONS = ['variables', 'list', 'dict', 'stack'];

// A python block: its lines as colored pieces. No settings, and not empty.
export function readPython(node: Code, file: string): Extract<Block, { kind: 'code' }> {
  if (node.meta) throw errorAt(file, node, `A python block has no settings. Remove "${node.meta}".`);
  if (node.value.trim() === '') throw errorAt(file, node, 'A python block cannot be empty.');
  return { kind: 'code', lines: highlightPython(node.value) };
}

// A large block: one to three lines of code in large type.
export function readLarge(node: Code, file: string): Extract<Block, { kind: 'large' }> {
  if (node.meta) throw errorAt(file, node, `A large block has no settings. Remove "${node.meta}".`);
  const count = node.value.split(/\r?\n/).length;
  if (node.value.trim() === '' || count > 3) {
    throw errorAt(file, node, 'A large block holds one to three lines of code.');
  }
  return { kind: 'large', lines: highlightPython(node.value) };
}

// A fenced block: python or large. Any other name, or none, is an error.
// (A steps block is not read here: it belongs to the python block before it, see readBody.)
export function readCodeBlock(node: Code, file: string): Block {
  const lang = node.lang;
  if (lang === 'python') return readPython(node, file);
  if (lang === 'large') return readLarge(node, file);
  if (lang === 'steps') {
    throw errorAt(file, node, 'A steps block must come right after a python block.');
  }
  if (lang !== null && lang !== undefined && ANIMATIONS.includes(lang)) {
    return readAnimation(node, file);
  }
  if (lang === null || lang === undefined) {
    throw errorAt(
      file,
      node,
      'A code block must be marked python (```python). This block has no language.',
    );
  }
  throw errorAt(file, node, `A code block must be marked python. "${lang}" is not allowed.`);
}
