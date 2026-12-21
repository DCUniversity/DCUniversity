import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { ExerciseDocument } from '../../types/exercise';
import { initHighlighter } from '../deck/highlightCode.ts';
import { ContentError } from '../errors/ContentError.ts';
import { MANIFEST_PATH, manifestFor } from './exerciseManifest.ts';
import { fontCss } from './fontCss.ts';
import { listExerciseDecks } from './listExerciseDecks.ts';
import { openPdfMaker } from './makePdf.ts';
import { readExercises } from './readExercises.ts';
import { renderExerciseHtml } from './renderExerciseHtml.ts';

interface Job {
  path: string; // where the PDF goes, relative to outDir
  title: string;
  document: ExerciseDocument;
}

// Every deck listed in the indexes, with its exercise document read (and so checked). A missing
// document or an unsupported piece of Markdown fails here, before any PDF is made.
function readJobs(contentRoot: string): Job[] {
  return listExerciseDecks(contentRoot).map((deck) => {
    const path = join(contentRoot, deck.documentPath);
    if (!existsSync(path)) {
      throw new ContentError(deck.documentPath, 'The exercise document of this deck does not exist.');
    }
    return {
      path: deck.pdfPath,
      title: deck.title,
      document: readExercises(readFileSync(path, 'utf8'), deck.documentPath),
    };
  });
}

// Makes the PDF of every deck's exercises into outDir (docs/specs/content/exercises-pdf.md), at
// exercises/<subject>/<level>/<group>/<deck file>.pdf, with exercises/manifest.json beside them.
// `footer` is the text at the bottom right of every page. Returns the PDF files written. Nothing is written when a document is not valid.
export async function buildExercisePdfs({
  contentRoot,
  outDir,
  footer,
}: {
  contentRoot: string;
  outDir: string;
  footer: string;
}): Promise<string[]> {
  const jobs = readJobs(contentRoot);
  await initHighlighter();
  const css = fontCss();
  const maker = await openPdfMaker();
  const files: string[] = [];
  try {
    for (const job of jobs) {
      const html = renderExerciseHtml(job.document, { title: job.title, fontCss: css });
      const pdf = await maker.make(html, footer);
      const file = join(outDir, job.path);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, pdf);
      files.push(file);
    }
  } finally {
    await maker.close();
  }
  const manifest = join(outDir, MANIFEST_PATH);
  mkdirSync(dirname(manifest), { recursive: true });
  writeFileSync(manifest, `${JSON.stringify(manifestFor(contentRoot, footer), null, 2)}\n`);
  return files;
}
