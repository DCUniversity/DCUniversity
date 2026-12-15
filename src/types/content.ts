import type { Slide } from './slide';

export interface DeckEntry {
  id: string;
  file: string;
  title: string;
  subtitle?: string;
  authors: string;
  slides: Slide[];
}

export interface Group {
  folder: string;
  title: string;
  decks: DeckEntry[];
}

export interface Level {
  folder: string;
  title: string;
  groups: Group[];
}

export interface Subject {
  folder: string;
  title: string;
  levels: Level[];
}

export interface Content {
  subjects: Subject[];
}
