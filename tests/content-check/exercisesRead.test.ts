// @vitest-environment node
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vitest';
import { initHighlighter } from '../../src/compiler/deck/highlightCode';
import { readExercises } from '../../src/compiler/exercises/readExercises';
import { renderExerciseHtml } from '../../src/compiler/exercises/renderExerciseHtml';

// Every real exercise document must be readable by the PDF step, so a problem shows up in
// `npm test` and not only when the PDFs are made (docs/specs/content/exercises-pdf.md).
const root = fileURLToPath(new URL('../../content', import.meta.url));

const documents: string[] = [];
for (const subject of (JSON.parse(readFileSync(`${root}/index.json`, 'utf8')) as { subjects: string[] }).subjects) {
  for (const level of readdirSync(`${root}/${subject}`, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
    for (const group of readdirSync(`${root}/${subject}/${level.name}`, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
      const folder = `${root}/${subject}/${level.name}/${group.name}/exercises`;
      if (!existsSync(folder)) continue;
      for (const file of readdirSync(folder).filter((name) => name.endsWith('.md'))) {
        documents.push(`${subject}/${level.name}/${group.name}/exercises/${file}`);
      }
    }
  }
}

beforeAll(async () => {
  await initHighlighter();
});

describe('the exercise documents, read for the PDF', () => {
  it('finds the documents', () => {
    expect(documents.length).toBeGreaterThan(0);
  });

  it('read without error and give every problem a title', () => {
    for (const relative of documents) {
      const document = readExercises(readFileSync(`${root}/${relative}`, 'utf8'), relative);
      expect(document.problems.length, relative).toBeGreaterThan(0);
      for (const problem of document.problems) expect(problem.title, relative).not.toBe('');
    }
  });

  it('render to a page with one section for each problem', () => {
    for (const relative of documents) {
      const document = readExercises(readFileSync(`${root}/${relative}`, 'utf8'), relative);
      const page = renderExerciseHtml(document, { title: relative, fontCss: '' });
      expect(page.match(/<section class="problem">/g)?.length, relative).toBe(document.problems.length);
    }
  });
});
