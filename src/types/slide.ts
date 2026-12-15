export type Slide =
  | { kind: 'section'; title: string }
  | { kind: 'normal'; title: string; description?: string; paragraphs: string[] };

export interface Deck {
  slides: Slide[];
}
