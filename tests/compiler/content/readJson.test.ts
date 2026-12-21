// @vitest-environment node
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { ContentError } from '../../../src/compiler/errors/ContentError';
import { readJson } from '../../../src/compiler/content/readJson';

const folders: string[] = [];
function write(name: string, text: string): string {
  const folder = mkdtempSync(join(tmpdir(), 'dcu-json-'));
  folders.push(folder);
  const path = join(folder, name);
  writeFileSync(path, text);
  return path;
}

afterEach(() => {
  for (const folder of folders.splice(0)) rmSync(folder, { recursive: true, force: true });
});

describe('readJson', () => {
  it('reads a JSON file', () => {
    expect(readJson(write('a.json', '{"a": [1, 2]}'))).toEqual({ a: [1, 2] });
  });

  it('fails with a ContentError naming the path when the file does not exist', () => {
    expect(() => readJson('/no/such/file.json')).toThrow(ContentError);
    expect(() => readJson('/no/such/file.json')).toThrow(/file\.json: The file does not exist/);
  });

  it('fails with a ContentError when the file is not valid JSON', () => {
    expect(() => readJson(write('b.json', '{oops'))).toThrow(/The file is not valid JSON/);
  });
});
