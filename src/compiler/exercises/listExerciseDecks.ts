import { join } from 'node:path';
import type { SubjectIndex } from '../../types/content';
import { exerciseZipPath } from '../../types/exerciseFile.ts';
import { readJson } from '../content/readJson.ts';

export interface ExerciseDeck {
  documentPath: string; // the exercise Markdown, relative to the content root
  zipPath: string; // where its download goes, relative to the folder the downloads are made into
  title: string;
}

// Every deck listed in the indexes, in site order, with where its exercise document is and where
// its download (zip) goes (docs/specs/content/exercises-pdf.md).
export function listExerciseDecks(contentRoot: string): ExerciseDeck[] {
  const root = readJson(join(contentRoot, 'index.json')) as { subjects: string[] };
  return root.subjects.flatMap((subject) => {
    const index = readJson(join(contentRoot, subject, 'index.json')) as SubjectIndex;
    return index.levels.flatMap((level) =>
      level.groups.flatMap((group) =>
        group.decks.map((deck) => ({
          documentPath: `${subject}/${level.folder}/${group.folder}/exercises/${deck.file}.md`,
          zipPath: exerciseZipPath({ subject, level: level.folder, group: group.folder, deck: deck.file }),
          title: deck.title,
        })),
      ),
    );
  });
}
