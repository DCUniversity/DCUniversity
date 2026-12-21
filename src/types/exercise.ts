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

// One problem: an exercise or a project. It starts on a page of its own in the PDF.
export interface Problem {
  title: string;
  blocks: ExerciseBlock[];
}

export interface ExerciseDocument {
  problems: Problem[];
}
