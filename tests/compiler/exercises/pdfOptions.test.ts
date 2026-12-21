// @vitest-environment node
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { pdfOptions } from '../../../src/compiler/exercises/pdfOptions';

const project = resolve('/project');
const config = { footer: 'Nome do site' };

describe('pdfOptions', () => {
  it('reads the content from content/, writes into the public folder and uses the site footer', () => {
    expect(pdfOptions([], {}, project, config)).toEqual({
      contentRoot: resolve(project, 'content'),
      outDir: resolve(project, 'src/app/public'),
      footer: 'Nome do site',
    });
  });

  it('reads the content from the folder named by CONTENT_DIR', () => {
    const options = pdfOptions([], { CONTENT_DIR: 'tests/e2e/content' }, project, config);
    expect(options.contentRoot).toBe(resolve(project, 'tests/e2e/content'));
  });

  it('writes into the folder named by --out', () => {
    const options = pdfOptions(['--out', 'saida'], {}, project, config);
    expect(options.outDir).toBe(resolve(project, 'saida'));
  });

  it('fails when --out has no folder after it', () => {
    expect(() => pdfOptions(['--out'], {}, project, config)).toThrow(/--out needs a folder/);
  });

  it('fails on an option it does not know', () => {
    expect(() => pdfOptions(['--x'], {}, project, config)).toThrow(/Unknown option "--x"/);
  });
});
