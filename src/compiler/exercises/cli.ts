// `npm run pdf`: makes the download of every deck's exercises, a zip with the PDF and the exercise
// files (docs/specs/content/exercises-pdf.md).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { DeckError } from '../errors/DeckError.ts';
import { ContentError } from '../errors/ContentError.ts';
import { buildExercisePdfs } from './buildExercisePdfs.ts';
import { pdfOptions } from './pdfOptions.ts';

const projectRoot = fileURLToPath(new URL('../../../', import.meta.url));
const config = JSON.parse(readFileSync(`${projectRoot}src/config.json`, 'utf8')) as { footer: string };

try {
  const options = pdfOptions(process.argv.slice(2), process.env, projectRoot, config);
  const files = await buildExercisePdfs(options);
  console.log(`Exercise downloads: ${files.length} zips made in ${options.outDir}`);
} catch (error) {
  // A problem in a document names its file (and line); anything else is shown whole.
  console.error(error instanceof DeckError || error instanceof ContentError ? error.message : error);
  process.exitCode = 1;
}
