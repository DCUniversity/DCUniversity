// @vitest-environment node
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { imageFinder, noImages } from '../../../src/compiler/content/findImage';
import { testDeckPath as root } from '../../helpers/testDecks';

// images-tree has: python/images/{subject,both}.svg, python/basic/variables/images/{group,both}.svg,
// and python/basic/other/images/other.svg
const tree = root('images-tree');
const find = imageFinder(tree, 'python/basic/variables');

describe('noImages', () => {
  it('finds nothing', () => {
    expect(noImages('caixa.svg')).toEqual([]);
  });
});

describe('imageFinder', () => {
  it('finds an image in the images folder of the group', () => {
    const label = 'python/basic/variables/images/group.svg';

    expect(find('group.svg')).toEqual([{ path: join(tree, label), label }]);
  });

  it('finds an image in the images folder of the subject', () => {
    const label = 'python/images/subject.svg';

    expect(find('subject.svg')).toEqual([{ path: join(tree, label), label }]);
  });

  it('finds a name that exists in both places, the group first', () => {
    const labels = find('both.svg').map((match) => match.label);

    expect(labels).toEqual(['python/basic/variables/images/both.svg', 'python/images/both.svg']);
  });

  it('finds nothing for a name that does not exist', () => {
    expect(find('nada.svg')).toEqual([]);
  });

  it('does not look in the images folder of another group', () => {
    expect(find('other.svg')).toEqual([]);
    expect(imageFinder(tree, 'python/basic/other')('other.svg')).toHaveLength(1);
  });

  it('finds nothing for a name that holds a folder, so it cannot leave the images folder', () => {
    expect(find('../images/group.svg')).toEqual([]);
    expect(find('images/group.svg')).toEqual([]);
    expect(find('..\\images\\group.svg')).toEqual([]);
  });
});
