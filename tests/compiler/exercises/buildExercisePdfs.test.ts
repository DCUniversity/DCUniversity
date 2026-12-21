// @vitest-environment node
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import { ContentError } from '../../../src/compiler/errors/ContentError';
import { DeckError } from '../../../src/compiler/errors/DeckError';
import { buildExercisePdfs } from '../../../src/compiler/exercises/buildExercisePdfs';
import { MANIFEST_PATH, manifestFor, staleExercisePdfs } from '../../../src/compiler/exercises/exerciseManifest';

const fixture = fileURLToPath(new URL('../../test-decks/exercise-content', import.meta.url));
const made: string[] = [];

function tempFolder(): string {
  const folder = mkdtempSync(join(tmpdir(), 'dcu-pdf-'));
  made.push(folder);
  return folder;
}

// A copy of the fixture content that a test may break.
function copyOfFixture(): string {
  const folder = tempFolder();
  cpSync(fixture, folder, { recursive: true });
  return folder;
}

afterEach(() => {
  for (const folder of made.splice(0)) rmSync(folder, { recursive: true, force: true });
});

describe('buildExercisePdfs', () => {
  it('makes one PDF for each deck, at the mirrored path under exercises/', async () => {
    const out = tempFolder();
    const files = await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    const one = join(out, 'exercises/python/basic/first/one.pdf');
    const two = join(out, 'exercises/python/basic/first/two.pdf');
    expect(files.sort()).toEqual([one, two].sort());
    for (const file of [one, two]) {
      expect(readFileSync(file).subarray(0, 5).toString('latin1')).toBe('%PDF-');
    }
  }, 120_000);

  it('writes the manifest of the documents the PDFs were made from', async () => {
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    const manifest = JSON.parse(readFileSync(join(out, MANIFEST_PATH), 'utf8'));
    expect(manifest).toEqual(manifestFor(fixture, 'Rodapé'));
    expect(staleExercisePdfs(fixture, out, 'Rodapé')).toEqual([]);
  }, 120_000);

  it('puts each problem on its own page', async () => {
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    const pages = (file: string) =>
      (readFileSync(join(out, file)).toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    expect(pages('exercises/python/basic/first/one.pdf')).toBe(2); // two problems
    expect(pages('exercises/python/basic/first/two.pdf')).toBe(1);
  }, 120_000);

  it('fails with the path of the missing file when a deck has no exercise document', async () => {
    const content = copyOfFixture();
    rmSync(join(content, 'python/basic/first/exercises/two.md'));
    const error = await buildExercisePdfs({ contentRoot: content, outDir: tempFolder(), footer: 'x' }).catch((e) => e);
    expect(error).toBeInstanceOf(ContentError);
    expect(error.file).toBe('python/basic/first/exercises/two.md');
    expect(error.reason).toMatch(/does not exist/);
  }, 120_000);

  it('fails with the file, line and reason when a document has content it does not support', async () => {
    const content = copyOfFixture();
    writeFileSync(join(content, 'python/basic/first/exercises/two.md'), '# Um\n\n> citação\n');
    const out = tempFolder();
    const error = await buildExercisePdfs({ contentRoot: content, outDir: out, footer: 'x' }).catch((e) => e);
    expect(error).toBeInstanceOf(DeckError);
    expect(error.file).toBe('python/basic/first/exercises/two.md');
    expect(error.line).toBe(3);
  }, 120_000);

  it('writes nothing when a document is not valid', async () => {
    const content = copyOfFixture();
    writeFileSync(join(content, 'python/basic/first/exercises/two.md'), 'solto\n');
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: content, outDir: out, footer: 'x' }).catch(() => undefined);
    expect(existsSync(join(out, 'exercises'))).toBe(false);
  }, 120_000);
});
