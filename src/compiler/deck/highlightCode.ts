import { createHighlighter } from 'shiki';
import type { CodeLine } from '../../types/slide';

const THEMES = { light: 'github-light', dark: 'github-dark' } as const;
// The plain text colors of the two themes, used if a piece comes back with no color.
const PLAIN = { light: '#24292e', dark: '#e1e4e8' };

type Highlighter = Awaited<ReturnType<typeof createHighlighter>>;

let highlighter: Highlighter | undefined;
let starting: Promise<void> | undefined;

// Starts the highlighter. It takes a moment, so it is done once, before any deck with code is read.
export async function initHighlighter(): Promise<void> {
  starting ??= createHighlighter({
    themes: [THEMES.light, THEMES.dark],
    langs: ['python'],
  }).then((started) => {
    highlighter = started;
  });
  await starting;
}

// The lines of Python code as colored pieces, with a light and a dark color on each piece.
// initHighlighter() must have finished first.
export function highlightPython(code: string): CodeLine[] {
  if (highlighter === undefined) {
    throw new Error('The code highlighter is not ready. Call initHighlighter() first.');
  }
  const lines = highlighter.codeToTokensWithThemes(code, { lang: 'python', themes: THEMES });
  return lines.map((line) =>
    line
      .filter((piece) => piece.content !== '')
      .map((piece) => ({
        text: piece.content,
        light: piece.variants.light?.color?.toLowerCase() ?? PLAIN.light,
        dark: piece.variants.dark?.color?.toLowerCase() ?? PLAIN.dark,
      })),
  );
}
