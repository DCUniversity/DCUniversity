import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { SubjectIndex } from '../../types/content';
import { exercisePdfPath } from '../../types/exerciseFile.ts';
import type { ExerciseDocument } from '../../types/exercise';
import { readJson } from '../content/readJson.ts';
import { initHighlighter } from '../deck/highlightCode.ts';
import { ContentError } from '../errors/ContentError.ts';
import { fontCss } from './fontCss.ts';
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
  const root = readJson(join(contentRoot, 'index.json')) as { subjects: string[] };
  return root.subjects.flatMap((subject) => {
    const index = readJson(join(contentRoot, subject, 'index.json')) as SubjectIndex;
    return index.levels.flatMap((level) =>
      level.groups.flatMap((group) =>
        group.decks.map((deck) => {
          const relative = `${subject}/${level.folder}/${group.folder}/exercises/${deck.file}.md`;
          const path = join(contentRoot, relative);
          if (!existsSync(path)) {
            throw new ContentError(relative, 'The exercise document of this deck does not exist.');
          }
          return {
            path: exercisePdfPath({ subject, level: level.folder, group: group.folder, deck: deck.file }),
            title: deck.title,
            document: readExercises(readFileSync(path, 'utf8'), relative),
          };
        }),
      ),
    );
  });
}

// Makes the PDF of every deck's exercises into outDir (docs/specs/content/exercises-pdf.md), at
// exercises/<subject>/<level>/<group>/<deck file>.pdf. `footer` is the text at the bottom right of
// every page. Returns the files written. Nothing is written when a document is not valid.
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
  return files;
}
