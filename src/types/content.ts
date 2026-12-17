import type { Slide } from './slide';

// The index files (index.json), as written by hand.
export interface DeckIndex {
  id: string;
  file: string;
  title: string;
  subtitle?: string;
  authors: string;
  summary: string[]; // what the deck covers: the list on the end screen, 1 to 6 sentences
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

// What went wrong in a deck, kept in the content while writing decks so an error screen can show it.
// line and column are missing for problems that are not inside the deck text (a missing file).
export interface DeckProblem {
  file: string;
  line?: number;
  column?: number;
  reason: string;
}

export interface DeckEntry {
  id: string;
  file: string;
  title: string;
  subtitle?: string;
  authors: string;
  summary: string[];
  slides: Slide[];
  // Only while writing decks (dev server): the deck could not be read, and slides is empty.
  error?: DeckProblem;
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
