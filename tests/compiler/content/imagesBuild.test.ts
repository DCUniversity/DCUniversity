// @vitest-environment node
import { build } from 'vite';
import { beforeAll, describe, expect, it } from 'vitest';
import { contentPlugin } from '../../../src/compiler/content/contentPlugin';
import { testDeckPath as root } from '../../helpers/testDecks';

type Output = { fileName: string; type: 'asset' | 'chunk'; code?: string };

// Builds a tiny page that imports the content of content-tree-with-images, which has two SVG files
// (python/images/shared.svg and python/basic/variables/images/diagram.svg), and keeps the result in memory.
async function buildImages(): Promise<Output[]> {
  const result = await build({
    root: root('build-entry'),
    configFile: false,
    logLevel: 'silent',
    plugins: [contentPlugin(root('content-tree-with-images'))],
    build: {
      write: false,
      assetsInlineLimit: 0, // never put a file inside the code, so the copy can be seen
      rollupOptions: { input: root('build-entry/main.js') },
    },
  });
  const outputs = Array.isArray(result) ? result : [result];
  return outputs.flatMap((one) => ('output' in one ? (one.output as Output[]) : []));
}

describe('images in the build', () => {
  let files: Output[] = [];
  beforeAll(async () => {
    files = await buildImages();
  }, 30000);

  it('copies every image file used by a deck into the assets folder', () => {
    const svgs = files.filter((file) => file.type === 'asset' && file.fileName.endsWith('.svg'));

    expect(svgs.map((file) => file.fileName.replace(/-[\w-]+\.svg$/, '.svg')).sort()).toEqual([
      'assets/diagram.svg',
      'assets/shared.svg',
    ]);
  });

  it('gives each copied file a hashed name, which the slide data points to', () => {
    const code = files.filter((file) => file.type === 'chunk').map((file) => file.code).join('');
    const svgs = files.filter((file) => file.type === 'asset' && file.fileName.endsWith('.svg'));

    expect(svgs).toHaveLength(2);
    for (const svg of svgs) expect(code).toContain(svg.fileName);
  });
});
