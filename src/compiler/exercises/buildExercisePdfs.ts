import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { strToU8, zipSync, type Zippable } from 'fflate';
import type { ExerciseDocument } from '../../types/exercise';
import { exercisePdfName, type ExerciseTheme } from '../../types/exerciseFile.ts';
import { initHighlighter } from '../deck/highlightCode.ts';
import { ContentError } from '../errors/ContentError.ts';
import { MANIFEST_PATH, manifestFor } from './exerciseManifest.ts';
import { exerciseFiles, fileSlug } from './exerciseFiles.ts';
import { fontCss } from './fontCss.ts';
import { listExerciseDecks } from './listExerciseDecks.ts';
import { openPdfMaker } from './makePdf.ts';
import { readExercises } from './readExercises.ts';
import { renderExerciseHtml } from './renderExerciseHtml.ts';
import { verificadorPy } from './verificador.ts';

interface Job {
  path: string; // where the light zip goes, relative to outDir
  darkPath: string; // where the dark zip goes
  title: string;
  document: ExerciseDocument;
  files: Zippable; // the Python files of the zip, by name (no folder yet)
}

// Every deck listed in the indexes, with its exercise document read (and so checked), and the
// Python files made. A missing document, an unsupported piece of Markdown or a broken case fails
// here, before anything is written.
function readJobs(contentRoot: string): Job[] {
  return listExerciseDecks(contentRoot).map((deck) => {
    const path = join(contentRoot, deck.documentPath);
    if (!existsSync(path)) {
      throw new ContentError(deck.documentPath, 'The exercise document of this deck does not exist.');
    }
    const document = readExercises(readFileSync(path, 'utf8'), deck.documentPath);
    const { files, tests } = exerciseFiles(document, deck.documentPath);
    const python: Zippable = {};
    if (files.length > 0) {
      python['verificador.py'] = strToU8(verificadorPy(tests));
      for (const file of files) python[file.name] = strToU8(file.content);
    }
    return { path: deck.zipPath, darkPath: deck.darkZipPath, title: deck.title, document, files: python };
  });
}

// Makes the downloads of every deck's exercises into outDir (docs/specs/content/exercises-pdf.md):
// a light zip at exercises/<subject>/<level>/<group>/<deck file>.zip and a dark one beside it at
// <deck file>.escuro.zip, each holding one folder with the PDF (in the colors of its theme),
// verificador.py and the exercise files, and exercises/manifest.json beside the zips. `footer` is
// the text at the bottom right of every PDF page. Returns the zip files written. Nothing is written
// when a document is not valid.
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
  const written: string[] = [];
  try {
    for (const job of jobs) {
      const folder = `${fileSlug(job.title)}_exercicios`;
      const zips: [ExerciseTheme, string][] = [
        ['light', job.path],
        ['dark', job.darkPath],
      ];
      for (const [theme, path] of zips) {
        const html = renderExerciseHtml(job.document, { title: job.title, fontCss: css, theme });
        const pdf = await maker.make(html, footer, theme);
        const entries: Zippable = { [exercisePdfName(job.title)]: new Uint8Array(pdf), ...job.files };
        const zip = zipSync({ [folder]: entries }); // the files get the date of the build
        const file = join(outDir, path);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, zip);
        written.push(file);
      }
    }
  } finally {
    await maker.close();
  }
  const manifest = join(outDir, MANIFEST_PATH);
  mkdirSync(dirname(manifest), { recursive: true });
  writeFileSync(manifest, `${JSON.stringify(manifestFor(contentRoot, footer), null, 2)}\n`);
  return written;
}
