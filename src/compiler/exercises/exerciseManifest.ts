import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { listExerciseDecks } from './listExerciseDecks.ts';
import { verificadorTemplate } from './verificador.ts';

// The downloads (zips) are made locally and committed (docs/specs/content/exercises-pdf.md). This
// file lists, for each zip, a hash of what it was made from: the document, the footer and the
// verificador.py template. A test can then tell when one of them changed and the zip was not made
// again (zip bytes cannot be compared: the PDF inside holds a date).
export const MANIFEST_PATH = 'exercises/manifest.json';

export type ExerciseManifest = Record<string, string>; // zip path -> hash

// `made` is everything else the zip depends on (the footer and the template), as one text.
export function sourceHash(markdown: string, made: string): string {
  return createHash('sha256').update(made).update('\0').update(markdown).digest('hex');
}

const madeFrom = (footer: string) => `${footer}\0${verificadorTemplate()}`;

// The manifest the current documents would give. Reads each document of the indexes.
export function manifestFor(contentRoot: string, footer: string): ExerciseManifest {
  const manifest: ExerciseManifest = {};
  const made = madeFrom(footer);
  for (const deck of listExerciseDecks(contentRoot)) {
    const hash = sourceHash(readFileSync(join(contentRoot, deck.documentPath), 'utf8'), made);
    manifest[deck.zipPath] = hash;
    manifest[deck.darkZipPath] = hash; // both are made from the same document
  }
  return manifest;
}

// What is wrong with the zips in folder: one message per problem, empty when all is well.
export function staleExercisePdfs(contentRoot: string, folder: string, footer: string): string[] {
  const manifestFile = join(folder, MANIFEST_PATH);
  const run = 'Run "npm run pdf" and commit the downloads.';
  if (!existsSync(manifestFile)) return [`${MANIFEST_PATH} is missing in ${folder}. ${run}`];
  const saved = JSON.parse(readFileSync(manifestFile, 'utf8')) as ExerciseManifest;
  const current = manifestFor(contentRoot, footer);
  const problems: string[] = [];
  for (const deck of listExerciseDecks(contentRoot)) {
    for (const zipPath of [deck.zipPath, deck.darkZipPath]) {
      if (!existsSync(join(folder, zipPath))) {
        problems.push(`${zipPath} is missing (deck "${deck.title}"). ${run}`);
      } else if (saved[zipPath] !== current[zipPath]) {
        problems.push(`${zipPath} was made from an older ${deck.documentPath} (or verificador.py). ${run}`);
      }
    }
  }
  return problems;
}
