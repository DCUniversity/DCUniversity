import type { Slide } from './slide';

// The index files (index.json), as written by hand.
export interface DeckIndex {
  id: string;
  file: string;
  title: string;
  subtitle?: string;
  authors: string;
}

export interface GroupIndex {
  folder: string;
  title: string;
  decks: DeckIndex[];
}

export interface LevelIndex {
  folder: string;
  title: string;
  groups: GroupIndex[];
}

export interface SubjectIndex {
  title: string;
  levels: LevelIndex[];
}

// The content tree handed to the site: the indexes plus every deck's slides.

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
