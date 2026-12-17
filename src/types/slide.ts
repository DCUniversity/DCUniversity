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

export type Block =
  | { kind: 'paragraph'; runs: Run[] }
  | { kind: 'list'; ordered: boolean; items: ListItem[] };

export type Slide =
  | { kind: 'section'; title: string }
  | { kind: 'normal'; title: string; description?: Run[]; body: Block[] };

export interface Deck {
  slides: Slide[];
}
