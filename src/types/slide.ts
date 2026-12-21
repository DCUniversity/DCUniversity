// A piece of text with the same formatting all through.
export interface Run {
  text: string;
  bold: boolean;
  italic: boolean;
  code: boolean;
}

// A list item: its text, and its sub-items (a list has two levels at most).
export interface ListItem {
  runs: Run[];
  children: ListItem[];
}

// One card of a cards block: its values (each one line, shown as written), and its optional names.
export interface Card {
  values: string[];
  name?: string;
  code?: string;
}

export type CalloutType = 'tip' | 'warning' | 'mistake' | 'note';

// A piece of a code line with one color per theme (colored when the content is built).
export interface Token {
  text: string;
  light: string;
  dark: string;
}

// A code line is its pieces, in order. A blank line has none.
export type CodeLine = Token[];

export type StepMode = 'highlight' | 'reveal';

// A Python value as written in a deck: source is its text, value is its normal form
// (decoded text for a string, normalized digits for a number, True, False or None).
export type PyValue =
  | {
      kind: 'int' | 'float' | 'complex' | 'str' | 'bytes' | 'bool' | 'none';
      source: string;
      value: string;
    }
  | { kind: 'tuple' | 'list' | 'set'; source: string; items: PyValue[] }
  | { kind: 'dict'; source: string; entries: { key: PyValue; value: PyValue }[] };

export interface Variable {
  name: string;
  value: PyValue;
}

// One step of a code block: the code line to light up or reach, and the variables to show (may be none).
export interface CodeStep {
  line: number;
  variables: Variable[];
}

// A marked part of a list or dictionary diagram. path is the positions to follow, one per level:
// the place of an item in a list or tuple, or the place of a key's row in a dictionary. slice
// (from, up to but not including to) is the last part when a range of a list is marked.
export interface Mark {
  path: number[];
  slice?: { from: number; to: number };
}

export interface VariablesStep {
  variables: Variable[];
}
export interface ListStep {
  name: string;
  items: PyValue[];
  marks: Mark[];
}
export interface DictStep {
  name: string;
  entries: { key: PyValue; value: PyValue }[];
  marks: Mark[];
}
export interface StackFrame {
  name: string;
  variables: Variable[];
}
export interface StackStep {
  frames: StackFrame[];
}

// A table cell is its text as runs. A row is its cells.
export type TableRow = Run[][];

export type Block =
  | { kind: 'paragraph'; runs: Run[] }
  | { kind: 'list'; ordered: boolean; items: ListItem[] }
  | { kind: 'table'; header: TableRow; rows: TableRow[] }
  | { kind: 'cards'; cards: Card[] }
  | { kind: 'callout'; type: CalloutType; paragraphs: Run[][] }
  | { kind: 'text'; paragraphs: Run[][] }
  | { kind: 'output'; lines: string[] }
  | { kind: 'code'; lines: CodeLine[]; steps?: { mode: StepMode; steps: CodeStep[] } }
  | { kind: 'large'; lines: CodeLine[] }
  | { kind: 'image'; alt: string; src: string }
  | { kind: 'variables'; steps: VariablesStep[] }
  | { kind: 'listDiagram'; steps: ListStep[] }
  | { kind: 'dict'; steps: DictStep[] }
  | { kind: 'stack'; steps: StackStep[] };

export type Slide =
  | { kind: 'section'; title: string }
  | { kind: 'normal'; title: string; description?: Run[]; body: Block[] };

export interface Deck {
  slides: Slide[];
}
