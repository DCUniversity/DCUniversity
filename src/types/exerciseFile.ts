// Where the PDF of a deck's exercises is, and what it is called when downloaded. Shared by the
// build step that makes the PDFs and by the end screen that links to them
// (docs/specs/content/exercises-pdf.md).

export interface DeckLocation {
  subject: string;
  level: string;
  group: string;
  deck: string; // the deck file name, without .md
}

// The path of the PDF, relative to the site: it mirrors the content path.
export function exercisePdfPath({ subject, level, group, deck }: DeckLocation): string {
  return `exercises/${subject}/${level}/${group}/${deck}.pdf`;
}

// The name the student sees: the deck title in lower case without accents, hyphens between words,
// then -exercicios.pdf.
export function exerciseDownloadName(title: string): string {
  const words = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return words === '' ? 'exercicios.pdf' : `${words}-exercicios.pdf`;
}
