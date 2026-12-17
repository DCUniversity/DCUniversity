import type { CodeLine } from '../../src/types/slide';

// The plain text of a colored code line: its pieces joined.
export const textOfLine = (line: CodeLine) => line.map((token) => token.text).join('');

// The plain text of every line.
export const textOfLines = (lines: CodeLine[]) => lines.map(textOfLine);

// A colored line for component tests: one piece per text, each with the same two colors.
export const lineOf = (...texts: string[]): CodeLine =>
  texts.map((text) => ({ text, light: '#111111', dark: '#eeeeee' }));
