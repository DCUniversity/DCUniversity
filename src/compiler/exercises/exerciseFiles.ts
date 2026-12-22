import type { ExerciseBlock, ExerciseCase, ExerciseCheck, ExerciseDocument, Problem, Run } from '../../types/exercise';
import { problemCases } from './exerciseCases.ts';

// The Python files of a deck's exercise download (docs/specs/content/exercises-pdf.md): one file
// per exercise that has a "Começo" section, with the question as comments, the two lines that run
// the test, the marked line and the start.

const PROJECT_PREFIXES = ['Mini-projeto:', 'Projeto guiado:', 'Projeto final:'];
const WIDTH = 79; // the longest comment line
const MARK = '# ---------- Escreva seu código abaixo ----------';

export function isProject(title: string): boolean {
  return PROJECT_PREFIXES.some((prefix) => title.startsWith(prefix));
}

// A title as a file name part: lower case, no accents, words joined by one underscore.
export function fileSlug(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

const textOfRuns = (runs: Run[]) => runs.map((run) => (run.code ? `\`${run.text}\`` : run.text)).join('');

// Breaks a text into lines of at most `width` characters, at spaces. A word longer than the line
// stays whole.
function wrap(text: string, width: number): string[] {
  const lines: string[] = [];
  for (const part of text.split('\n')) {
    let line = '';
    for (const word of part.split(/\s+/).filter((w) => w !== '')) {
      if (line !== '' && line.length + 1 + word.length > width) {
        lines.push(line);
        line = word;
      } else {
        line = line === '' ? word : `${line} ${word}`;
      }
    }
    lines.push(line);
  }
  return lines;
}

// The lines of one block, before the "# " of a comment is added.
function blockLines(block: ExerciseBlock, width: number): string[] {
  switch (block.kind) {
    case 'heading':
      return [block.text];
    case 'paragraph':
      return wrap(textOfRuns(block.runs), width);
    case 'list':
      return block.items.flatMap((item, index) => {
        const marker = block.ordered ? `${index + 1}. ` : '- ';
        const [first, ...rest] = wrap(textOfRuns(item), width - marker.length);
        return [`${marker}${first}`, ...rest.map((line) => `${' '.repeat(marker.length)}${line}`)];
      });
    case 'code':
      return block.text.split('\n').map((line) => `    ${line}`);
    case 'table':
      return [block.header, ...block.rows].map((row) => row.map(textOfRuns).join(' | '));
  }
}

// The question of a problem as Python comments: the title, then each block, with an empty comment
// line between blocks.
export function questionComment(problem: Problem): string {
  const comment = (line: string) => (line === '' ? '#' : `# ${line}`.trimEnd());
  const parts = [[problem.title], ...problem.blocks.map((block) => blockLines(block, WIDTH - 2))];
  return parts.map((lines) => lines.map(comment).join('\n')).join('\n#\n');
}

function fileContent(problem: Problem): string {
  const start = problem.start!;
  const body = start.kind === 'comment' ? `# ${start.text}` : start.text.replace(/\n+$/, '');
  return (
    `${questionComment(problem)}\n\n` +
    'from verificador import testar\n' +
    'testar(__file__)  # testa o seu programa com os exemplos e com outros casos\n\n' +
    `${MARK}\n${body}\n`
  );
}

// What verificador.py runs for one exercise file: its cases and its code checks.
export interface FileTests {
  cases: ExerciseCase[];
  checks: ExerciseCheck[];
}

// The exercise files of a document, numbered in order (two digits), and the tests of each file by
// its name. Projects and exercises without a Começo get no file, and are not counted.
export function exerciseFiles(
  document: ExerciseDocument,
  file: string,
): { files: { name: string; content: string }[]; tests: Record<string, FileTests> } {
  const files: { name: string; content: string }[] = [];
  const tests: Record<string, FileTests> = {};
  for (const problem of document.problems) {
    if (isProject(problem.title) || problem.start === undefined) continue;
    const name = `${String(files.length + 1).padStart(2, '0')}_${fileSlug(problem.title)}.py`;
    files.push({ name, content: fileContent(problem) });
    tests[name] = { cases: problemCases(problem, file), checks: problem.checks ?? [] };
  }
  return { files, tests };
}
