// @vitest-environment node
import { cpSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import {
  MANIFEST_PATH,
  manifestFor,
  sourceHash,
  staleExercisePdfs,
} from '../../../src/compiler/exercises/exerciseManifest';

const fixture = fileURLToPath(new URL('../../test-decks/exercise-content', import.meta.url));
const made: string[] = [];

function tempFolder(): string {
  const folder = mkdtempSync(join(tmpdir(), 'dcu-manifest-'));
  made.push(folder);
  return folder;
}

// A public folder holding fake PDFs and the manifest for the fixture content.
function publicFolderFor(contentRoot: string, footer: string): string {
  const folder = tempFolder();
  const manifest = manifestFor(contentRoot, footer);
  for (const pdfPath of Object.keys(manifest)) {
    mkdirSync(dirname(join(folder, pdfPath)), { recursive: true });
    writeFileSync(join(folder, pdfPath), '%PDF-');
  }
  writeFileSync(join(folder, MANIFEST_PATH), JSON.stringify(manifest));
  return folder;
}

afterEach(() => {
  for (const folder of made.splice(0)) rmSync(folder, { recursive: true, force: true });
});

describe('sourceHash', () => {
  it('is the same for the same text and footer', () => {
    expect(sourceHash('a', 'f')).toBe(sourceHash('a', 'f'));
  });

  it('changes when the text changes', () => {
    expect(sourceHash('a', 'f')).not.toBe(sourceHash('b', 'f'));
  });

  it('changes when the footer changes', () => {
    expect(sourceHash('a', 'f')).not.toBe(sourceHash('a', 'g'));
  });
});

describe('manifestFor', () => {
  it('has one hash for each zip path of the content, light and dark, the same for both', () => {
    const manifest = manifestFor(fixture, 'Rodapé');
    expect(Object.keys(manifest)).toEqual([
      'exercises/python/basic/first/one.zip',
      'exercises/python/basic/first/one.escuro.zip',
      'exercises/python/basic/first/two.zip',
      'exercises/python/basic/first/two.escuro.zip',
    ]);
    expect(manifest['exercises/python/basic/first/one.escuro.zip']).toBe(manifest['exercises/python/basic/first/one.zip']);
    for (const hash of Object.values(manifest)) expect(hash).toMatch(/^[0-9a-f]{64}$/);
  });
});

describe('staleExercisePdfs', () => {
  it('finds nothing when every PDF is there and made from the current documents', () => {
    const folder = publicFolderFor(fixture, 'Rodapé');
    expect(staleExercisePdfs(fixture, folder, 'Rodapé')).toEqual([]);
  });

  it('says to run npm run pdf when there is no manifest', () => {
    const problems = staleExercisePdfs(fixture, tempFolder(), 'Rodapé');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toMatch(/manifest/);
    expect(problems[0]).toMatch(/npm run pdf/);
  });

  it('names a deck whose PDF file is missing', () => {
    const folder = publicFolderFor(fixture, 'Rodapé');
    rmSync(join(folder, 'exercises/python/basic/first/two.zip'));
    const problems = staleExercisePdfs(fixture, folder, 'Rodapé');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toMatch(/exercises\/python\/basic\/first\/two\.zip/);
    expect(problems[0]).toMatch(/missing/);
  });

  it('names a deck whose dark zip is missing', () => {
    const folder = publicFolderFor(fixture, 'Rodapé');
    rmSync(join(folder, 'exercises/python/basic/first/one.escuro.zip'));
    const problems = staleExercisePdfs(fixture, folder, 'Rodapé');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toMatch(/exercises\/python\/basic\/first\/one\.escuro\.zip/);
    expect(problems[0]).toMatch(/missing/);
  });

  it('names a deck whose document changed after its PDF was made', () => {
    const content = tempFolder();
    cpSync(fixture, content, { recursive: true });
    const folder = publicFolderFor(content, 'Rodapé');
    writeFileSync(join(content, 'python/basic/first/exercises/one.md'), '# Outro\n');
    const problems = staleExercisePdfs(content, folder, 'Rodapé');
    expect(problems).toHaveLength(2); // its light and its dark zip
    for (const problem of problems) {
      expect(problem).toMatch(/python\/basic\/first\/exercises\/one\.md/);
      expect(problem).toMatch(/npm run pdf/);
    }
  });

  it('names every zip when the footer changed', () => {
    const folder = publicFolderFor(fixture, 'Rodapé');
    expect(staleExercisePdfs(fixture, folder, 'Outro rodapé')).toHaveLength(4);
  });
});
