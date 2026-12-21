import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

// The faces the PDF uses, read from the font packages the site already has (no network needed).
// Docs: docs/specs/content/exercises-pdf.md, "Fonts".
const FACES = [
  { package: '@fontsource/open-sans', file: 'open-sans-latin-400-normal.woff2', family: 'Open Sans', weight: 400, style: 'normal' },
  { package: '@fontsource/open-sans', file: 'open-sans-latin-400-italic.woff2', family: 'Open Sans', weight: 400, style: 'italic' },
  { package: '@fontsource/open-sans', file: 'open-sans-latin-600-normal.woff2', family: 'Open Sans', weight: 600, style: 'normal' },
  { package: '@fontsource/open-sans', file: 'open-sans-latin-700-normal.woff2', family: 'Open Sans', weight: 700, style: 'normal' },
  { package: '@fontsource/jetbrains-mono', file: 'jetbrains-mono-latin-400-normal.woff2', family: 'JetBrains Mono', weight: 400, style: 'normal' },
] as const;

const require = createRequire(import.meta.url);

// The @font-face rules of the faces, with each font file inside the css as base64, so the page
// that the PDF is printed from needs no other file.
export function fontCss(): string {
  return FACES.map((face) => {
    const folder = dirname(require.resolve(`${face.package}/package.json`));
    const data = readFileSync(join(folder, 'files', face.file)).toString('base64');
    return `@font-face { font-family: "${face.family}"; font-weight: ${face.weight}; font-style: ${face.style}; src: url(data:font/woff2;base64,${data}) format("woff2"); }`;
  }).join('\n');
}
