// @vitest-environment node
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { devPdfMiddleware } from '../../../src/compiler/exercises/devPdfMiddleware';

const folders: string[] = [];

function outDirWith(file?: string): string {
  const out = mkdtempSync(join(tmpdir(), 'dcu-devpdf-'));
  folders.push(out);
  if (file) {
    mkdirSync(join(out, 'exercises/python/basic/g'), { recursive: true });
    writeFileSync(join(out, file), '%PDF-1.4 teste');
  }
  return out;
}

afterEach(() => {
  for (const folder of folders.splice(0)) rmSync(folder, { recursive: true, force: true });
});

// A minimal response that remembers what was written to it.
function run(outDir: string, url: string) {
  const sent = { status: 0, headers: {} as Record<string, string>, body: undefined as Buffer | string | undefined, next: false };
  const response = {
    statusCode: 200,
    setHeader(name: string, value: string) {
      sent.headers[name.toLowerCase()] = value;
    },
    end(body?: Buffer | string) {
      sent.status = response.statusCode;
      sent.body = body;
    },
  };
  devPdfMiddleware(outDir)({ url } as never, response as never, () => {
    sent.next = true;
  });
  return sent;
}

describe('devPdfMiddleware', () => {
  it('serves a zip that npm run pdf made, as application/zip', () => {
    const out = outDirWith('exercises/python/basic/g/d.zip');
    const sent = run(out, '/exercises/python/basic/g/d.zip');
    expect(sent.status).toBe(200);
    expect(sent.headers['content-type']).toBe('application/zip');
    expect(sent.body?.toString()).toBe('%PDF-1.4 teste');
  });

  it('answers 404, not the page, when the zip has not been made', () => {
    const sent = run(outDirWith(), '/exercises/python/basic/g/d.zip');
    expect(sent.status).toBe(404);
    expect(sent.headers['content-type']).toMatch(/text\/plain/);
    expect(String(sent.body)).toMatch(/npm run pdf/);
    expect(sent.next).toBe(false);
  });

  it('ignores the query of the address', () => {
    const out = outDirWith('exercises/python/basic/g/d.zip');
    expect(run(out, '/exercises/python/basic/g/d.zip?x=1').status).toBe(200);
  });

  it('leaves every other address to the next handler', () => {
    const sent = run(outDirWith(), '/src/main.tsx');
    expect(sent.next).toBe(true);
    expect(sent.status).toBe(0);
  });

  it('never serves a file outside the exercises folder', () => {
    const out = outDirWith('exercises/python/basic/g/d.zip');
    writeFileSync(join(out, 'secret.txt'), 'x');
    const sent = run(out, '/exercises/../secret.txt');
    expect(sent.status).toBe(404);
    expect(run(out, '/exercises/%2e%2e/secret.txt').status).toBe(404);
  });

  it('answers 404 for an address that is not a .zip file', () => {
    const out = outDirWith('exercises/python/basic/g/d.zip');
    writeFileSync(join(out, 'exercises/python/basic/g/d.pdf'), '%PDF-');
    expect(run(out, '/exercises/python/basic/g/d.pdf').status).toBe(404);
  });

  it('answers 404 for a folder address', () => {
    const out = outDirWith('exercises/python/basic/g/d.zip');
    expect(run(out, '/exercises/python/basic/g/').status).toBe(404);
  });
});
