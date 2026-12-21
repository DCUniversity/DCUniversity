import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listExerciseDecks } from './listExerciseDecks.ts';

// The PDFs are made locally and committed (docs/specs/content/exercises-pdf.md). This file lists,
// for each PDF, a hash of the document and footer it was made from, so a test can tell when a
// document changed and its PDF was not made again (PDF bytes cannot be compared: they hold a date).
export const MANIFEST_PATH = 'exercises/manifest.json';

export type ExerciseManifest = Record<string, string>; // PDF path -> hash

export function sourceHash(markdown: string, footer: string): string {
  return createHash('sha256').update(footer).update('\0').update(markdown).digest('hex');
}

// The manifest the current documents would give. Reads each document of the indexes.
export function manifestFor(contentRoot: string, footer: string): ExerciseManifest {
  const manifest: ExerciseManifest = {};
  for (const deck of listExerciseDecks(contentRoot)) {
    manifest[deck.pdfPath] = sourceHash(readFileSync(join(contentRoot, deck.documentPath), 'utf8'), footer);
  }
  return manifest;
}

// What is wrong with the PDFs in pdfFolder: one message per problem, empty when all is well.
export function staleExercisePdfs(contentRoot: string, pdfFolder: string, footer: string): string[] {
  const manifestFile = join(pdfFolder, MANIFEST_PATH);
  if (!existsSync(manifestFile)) {
    return [`${MANIFEST_PATH} is missing in ${pdfFolder}. Run "npm run pdf" and commit the PDFs.`];
  }
  const made = JSON.parse(readFileSync(manifestFile, 'utf8')) as ExerciseManifest;
  const problems: string[] = [];
  for (const deck of listExerciseDecks(contentRoot)) {
    if (!existsSync(join(pdfFolder, deck.pdfPath))) {
      problems.push(`${deck.pdfPath} is missing (deck "${deck.title}"). Run "npm run pdf" and commit the PDFs.`);
      continue;
    }
    const hash = sourceHash(readFileSync(join(contentRoot, deck.documentPath), 'utf8'), footer);
    if (made[deck.pdfPath] !== hash) {
      problems.push(`${deck.pdfPath} was made from an older ${deck.documentPath}. Run "npm run pdf" and commit the PDFs.`);
    }
  }
  return problems;
}
