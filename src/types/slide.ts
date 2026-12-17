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

// One step of a code block: the code line to light up or reach, and the variables to show (may be none).
export interface CodeStep {
  line: number;
  variables: { name: string; value: string }[];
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
  | { kind: 'code'; lines: CodeLine[]; steps?: { mode: StepMode; steps: CodeStep[] } }
  | { kind: 'large'; lines: CodeLine[] }
  | { kind: 'image'; alt: string; src: string };

export type Slide =
  | { kind: 'section'; title: string }
  | { kind: 'normal'; title: string; description?: Run[]; body: Block[] };

export interface Deck {
  slides: Slide[];
}
