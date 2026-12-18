import type { Image } from 'mdast';
import type { Block } from '../../types/slide';
import type { ImageFinder } from '../content/findImage.ts';
import { errorAt } from './nodeHelpers.ts';

const TYPES = ['.png', '.webp', '.svg'];

// An image block: its description (alt text) and the file it points to.
// Fails on an address that is not a plain file name, a file type that is not allowed, a missing
// description, a title, a file that does not exist, or a name that exists in two images folders.
export function readImage(
  node: Image,
  file: string,
  find: ImageFinder,
): Extract<Block, { kind: 'image' }> {
  const name = node.url;
  if (/[\\/]/.test(name) || /^[a-z][a-z0-9+.-]*:/i.test(name)) {
    throw errorAt(
      file,
      node,
      `An image is written by its file name only, with no folder or web address: "${name}".`,
    );
  }
  if (!TYPES.some((type) => name.toLowerCase().endsWith(type))) {
    throw errorAt(
      file,
      node,
      `The image type of "${name}" is not allowed. Use PNG, WebP or SVG.`,
    );
  }
  const alt = (node.alt ?? '').trim();
  if (alt === '') {
    throw errorAt(
      file,
      node,
      'An image needs a description in the brackets: ![description](file.svg).',
    );
  }
  if (node.title) {
    throw errorAt(file, node, `An image has no title text. Remove "${node.title}".`);
  }

  const matches = find(name);
  if (matches.length === 0) {
    throw errorAt(
      file,
      node,
      `The image file "${name}" does not exist in the images folder of the group or in the images folder of the subject.`,
    );
  }
  if (matches.length > 1) {
    const places = matches.map((match) => match.label).join(' and ');
    throw errorAt(
      file,
      node,
      `The image "${name}" exists in two places: ${places}. Use different names.`,
    );
  }
  return { kind: 'image', alt, src: matches[0].path };
}
