// @vitest-environment node
import { describe, expect, it } from 'vitest';
import type { ImageFinder } from '../../../src/compiler/content/findImage';
import { readImage } from '../../../src/compiler/deck/readImage';
import { errorFrom, imageOf, position } from '../../helpers/markdown';

const one: ImageFinder = (name) => [{ path: `/fake/group/${name}`, label: `group/${name}` }];
const two: ImageFinder = (name) => [
  { path: `/fake/group/${name}`, label: `group/${name}` },
  { path: `/fake/subject/${name}`, label: `subject/${name}` },
];
const none: ImageFinder = () => [];

describe('readImage', () => {
  const read = (markdown: string, find: ImageFinder = one) =>
    readImage(imageOf(markdown), 'a.md', find);

  it('reads the description and the file that was found', () => {
    expect(read('![Uma caixa](caixa.svg)')).toEqual({
      kind: 'image',
      alt: 'Uma caixa',
      src: '/fake/group/caixa.svg',
    });
  });

  it.each(['a.png', 'a.webp', 'a.svg', 'A.PNG'])('accepts the file %s', (name) => {
    expect(read(`![x](${name})`).src).toBe(`/fake/group/${name}`);
  });

  it('rejects a missing description, at the image', () => {
    const error = errorFrom(() => read('![](caixa.svg)'));

    expect(error.reason).toBe(
      'An image needs a description in the brackets: ![description](file.svg).',
    );
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a description that is only spaces', () => {
    const error = errorFrom(() => read('![ ](caixa.svg)'));

    expect(error.reason).toContain('An image needs a description');
  });

  it.each(['https://example.com/a.png', 'pasta/a.png', '../a.png', '/a.png', 'a\\b.png'])(
    'rejects the address %s: only a plain file name is allowed',
    (address) => {
      const error = errorFrom(() => read(`![x](<${address}>)`));

      expect(error.reason).toBe(
        `An image is written by its file name only, with no folder or web address: "${address}".`,
      );
    },
  );

  it.each(['foto.gif', 'foto.jpg', 'foto.jpeg', 'foto', 'foto.png.txt'])(
    'rejects the file type of %s',
    (name) => {
      const error = errorFrom(() => read(`![x](${name})`));

      expect(error.reason).toBe(`The image type of "${name}" is not allowed. Use PNG, WebP or SVG.`);
    },
  );

  it('rejects a title after the address', () => {
    const error = errorFrom(() => read('![x](caixa.svg "um título")'));

    expect(error.reason).toBe('An image has no title text. Remove "um título".');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a file that does not exist', () => {
    const error = errorFrom(() => read('![x](nada.svg)', none));

    expect(error.reason).toBe(
      'The image file "nada.svg" does not exist in the images folder of the group or in the images folder of the subject.',
    );
  });

  it('rejects a name that exists in two images folders, naming both files', () => {
    const error = errorFrom(() => read('![x](both.svg)', two));

    expect(error.reason).toBe(
      'The image "both.svg" exists in two places: group/both.svg and subject/both.svg. Use different names.',
    );
  });
});
