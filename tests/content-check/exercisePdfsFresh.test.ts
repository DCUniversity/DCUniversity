// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { staleExercisePdfs } from '../../src/compiler/exercises/exerciseManifest';

// The exercise PDFs are made locally and committed (docs/specs/content/exercises-pdf.md). This
// fails when one is missing or made from an older document, so it is not forgotten.
const content = fileURLToPath(new URL('../../content', import.meta.url));
const publicFolder = fileURLToPath(new URL('../../src/app/public', import.meta.url));
const { footer } = JSON.parse(readFileSync(fileURLToPath(new URL('../../src/config.json', import.meta.url)), 'utf8')) as {
  footer: string;
};

describe('the committed exercise PDFs', () => {
  it('exist for every deck and are made from the current documents', () => {
    expect(staleExercisePdfs(content, publicFolder, footer)).toEqual([]);
  });
});
