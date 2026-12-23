// Where the exercise download of a deck is (a zip with the PDF and the exercise files), and what it
// is called when downloaded. Shared by the build step that makes the zips and by the end screen
// that links to them (docs/specs/content/exercises-pdf.md).

export interface DeckLocation {
  subject: string;
  level: string;
  group: string;
  deck: string; // the deck file name, without .md
}

// Each deck has a light and a dark download, matching the site themes.
export type ExerciseTheme = 'light' | 'dark';

// The path of the zip, relative to the site: it mirrors the content path. The dark zip sits beside
// the light one, as <deck>.escuro.zip.
export function exerciseZipPath({ subject, level, group, deck }: DeckLocation, theme: ExerciseTheme = 'light'): string {
  const ending = theme === 'dark' ? '.escuro.zip' : '.zip';
  return `exercises/${subject}/${level}/${group}/${deck}${ending}`;
}

// The deck title in lower case without accents, hyphens between words, then -exercicios.
function baseName(title: string): string {
  const words = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return words === '' ? 'exercicios' : `${words}-exercicios`;
}

// The name the student sees when downloading.
export function exerciseDownloadName(title: string): string {
  return `${baseName(title)}.zip`;
}

// The name of the PDF inside the zip.
export function exercisePdfName(title: string): string {
  return `${baseName(title)}.pdf`;
}
