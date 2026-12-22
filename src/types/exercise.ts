// An exercise document (content/<subject>/<level>/<group>/exercises/<deck>.md) as read by the
// compiler: the problems, each a list of blocks. Format: docs/specs/content/course-design.md,
// "Exercise documents"; how it becomes a PDF: docs/specs/content/exercises-pdf.md.

// A piece of text with the same formatting. Only the marks that are on are present.
export interface Run {
  text: string;
  bold?: true;
  italic?: true;
  code?: true;
}

export type ExerciseBlock =
  | { kind: 'paragraph'; runs: Run[] }
  | { kind: 'heading'; level: 2 | 3; text: string } // a section (Entrada...) or an example
  | { kind: 'list'; ordered: boolean; items: Run[][] }
  | { kind: 'code'; language: 'python' | 'text'; text: string }
  | { kind: 'table'; header: Run[][]; rows: Run[][][] };

// What the exercise file holds under the marked line (docs/specs/content/exercises-pdf.md): a
// one-line comment, or code (the broken program of a "fix it" exercise).
export type ExerciseStart = { kind: 'comment'; text: string } | { kind: 'code'; text: string };

// One case the exercise file tests: what is typed (the lines, each ending with a line break) and
// what the program must print.
export interface ExerciseCase {
  name: string; // "Exemplo 1", "Teste 2"
  input: string;
  output: string;
}

// One check of the student's code, from the closed list (docs/specs/content/exercises-pdf.md, Code
// checks). `text` is the check as written in the document, shown to the student.
export type ExerciseCheck = { text: string } & (
  | { kind: 'uses' | 'avoids'; target: string }
  | { kind: 'count'; target: string; count: number }
  | { kind: 'printValues' | 'blankLine' | 'range3' }
  | { kind: 'comments'; count: number }
  | { kind: 'defines'; name: string; params: string[] }
);

// One problem: an exercise or a project. It starts on a page of its own in the PDF.
export interface Problem {
  title: string;
  blocks: ExerciseBlock[]; // what the PDF shows
  start?: ExerciseStart; // the "Começo" section; without it, the exercise gets no file
  testBlocks?: ExerciseBlock[]; // the "Testes" section, not shown in the PDF
  checks?: ExerciseCheck[]; // the "Verificações" section, not shown in the PDF
}

export interface ExerciseDocument {
  problems: Problem[];
}
