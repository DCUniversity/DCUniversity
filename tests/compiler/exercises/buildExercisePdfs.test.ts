// @vitest-environment node
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { unzipSync } from 'fflate';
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

// The files of a zip, by path (the entry of the folder itself, ending with /, is left out).
const unzip = (file: string) =>
  Object.fromEntries(Object.entries(unzipSync(new Uint8Array(readFileSync(file)))).filter(([name]) => !name.endsWith('/')));
const pages = (pdf: Uint8Array) => (Buffer.from(pdf).toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;

afterEach(() => {
  for (const folder of made.splice(0)) rmSync(folder, { recursive: true, force: true });
});

describe('buildExercisePdfs', () => {
  it('makes a light and a dark zip for each deck, at the mirrored path under exercises/', async () => {
    const out = tempFolder();
    const files = await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    const zips = ['one.zip', 'one.escuro.zip', 'two.zip', 'two.escuro.zip'].map((name) =>
      join(out, 'exercises/python/basic/first', name),
    );
    expect(files.sort()).toEqual(zips.sort());
    expect(existsSync(join(out, 'exercises/python/basic/first/one.pdf'))).toBe(false);
  }, 120_000);

  it('gives the dark zip the same files as the light one, and a PDF with the same pages', async () => {
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    const light = unzip(join(out, 'exercises/python/basic/first/one.zip'));
    const dark = unzip(join(out, 'exercises/python/basic/first/one.escuro.zip'));
    expect(Object.keys(dark).sort()).toEqual(Object.keys(light).sort());
    const pdf = 'um_exercicios/um-exercicios.pdf';
    expect(Buffer.from(dark[pdf].subarray(0, 5)).toString('latin1')).toBe('%PDF-');
    expect(pages(dark[pdf])).toBe(pages(light[pdf]));
    expect(Buffer.from(dark['um_exercicios/verificador.py']).equals(Buffer.from(light['um_exercicios/verificador.py']))).toBe(true);
  }, 120_000);

  it('puts the PDF, verificador.py and the exercise files in one folder named after the deck', async () => {
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    const entries = unzip(join(out, 'exercises/python/basic/first/one.zip'));
    expect(Object.keys(entries).sort()).toEqual([
      'um_exercicios/01_primeiro_problema.py',
      'um_exercicios/um-exercicios.pdf',
      'um_exercicios/verificador.py',
    ]);
    expect(Buffer.from(entries['um_exercicios/um-exercicios.pdf'].subarray(0, 5)).toString('latin1')).toBe('%PDF-');
    const exercise = Buffer.from(entries['um_exercicios/01_primeiro_problema.py']).toString('utf8');
    expect(exercise).toContain('# Primeiro problema');
    expect(exercise).toContain('testar(__file__)');
    expect(exercise).toContain('# Mostre a palavra Oi.');
    const verificador = Buffer.from(entries['um_exercicios/verificador.py']).toString('utf8');
    expect(verificador).toContain('01_primeiro_problema.py');
    expect(verificador).toContain('Teste 1');
  }, 120_000);

  it('has only the PDF when no exercise of the deck has a Começo', async () => {
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    expect(Object.keys(unzip(join(out, 'exercises/python/basic/first/two.zip')))).toEqual(['dois_exercicios/dois-exercicios.pdf']);
  }, 120_000);

  it('makes the same zip twice from the same content', async () => {
    const first = tempFolder();
    const second = tempFolder();
    await buildExercisePdfs({ contentRoot: fixture, outDir: first, footer: 'Rodapé' });
    await buildExercisePdfs({ contentRoot: fixture, outDir: second, footer: 'Rodapé' });
    const names = (folder: string) => Object.keys(unzip(join(folder, 'exercises/python/basic/first/one.zip')));
    expect(names(first)).toEqual(names(second));
  }, 120_000);

  it('writes the manifest of the documents the zips were made from', async () => {
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    const manifest = JSON.parse(readFileSync(join(out, MANIFEST_PATH), 'utf8'));
    expect(manifest).toEqual(manifestFor(fixture, 'Rodapé'));
    expect(staleExercisePdfs(fixture, out, 'Rodapé')).toEqual([]);
  }, 120_000);

  it('puts each problem on its own page of the PDF', async () => {
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: fixture, outDir: out, footer: 'Rodapé' });
    expect(pages(unzip(join(out, 'exercises/python/basic/first/one.zip'))['um_exercicios/um-exercicios.pdf'])).toBe(2);
    expect(pages(unzip(join(out, 'exercises/python/basic/first/two.zip'))['dois_exercicios/dois-exercicios.pdf'])).toBe(1);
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

  it('fails, naming the problem, when a case of an exercise file is broken', async () => {
    const content = copyOfFixture();
    writeFileSync(
      join(content, 'python/basic/first/exercises/two.md'),
      '# Um\n\n## Começo\n\nFaça.\n\n## Testes\n\n### Teste 1\n\n**Entrada:** 1\n',
    );
    const error = await buildExercisePdfs({ contentRoot: content, outDir: tempFolder(), footer: 'x' }).catch((e) => e);
    expect(error).toBeInstanceOf(ContentError);
    expect(error.reason).toMatch(/"Um", Teste 1/);
  }, 120_000);

  it('writes nothing when a document is not valid', async () => {
    const content = copyOfFixture();
    writeFileSync(join(content, 'python/basic/first/exercises/two.md'), 'solto\n');
    const out = tempFolder();
    await buildExercisePdfs({ contentRoot: content, outDir: out, footer: 'x' }).catch(() => undefined);
    expect(existsSync(join(out, 'exercises'))).toBe(false);
  }, 120_000);
});
