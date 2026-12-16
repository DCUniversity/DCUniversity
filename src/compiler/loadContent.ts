import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type {
  Content,
  DeckEntry,
  DeckIndex,
  Group,
  GroupIndex,
  Level,
  LevelIndex,
  Subject,
  SubjectIndex,
} from '../types/content';
import { parseDeck } from './parseDeck.ts';

// Reads and parses a JSON file. A missing or invalid file fails, naming the path.
export function readJson(path: string): unknown {
  if (!existsSync(path)) throw new Error(`${path}: the file does not exist.`);
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    throw new Error(`${path}: the file is not valid JSON.`);
  }
}

// One deck: its index data plus the slides read from its .md file.
// groupPath is the group folder, relative to contentRoot (e.g. python/basic/variables).
export function loadDeck(contentRoot: string, groupPath: string, entry: DeckIndex): DeckEntry {
  const relativePath = `${groupPath}/${entry.file}.md`;
  const path = join(contentRoot, relativePath);
  if (!existsSync(path)) {
    throw new Error(`${relativePath}: the deck file listed in the index does not exist.`);
  }
  const deck = parseDeck(readFileSync(path, 'utf8'), relativePath);
  return { ...entry, slides: deck.slides };
}

// Every deck of a group, in the order of the index.
export function loadGroup(contentRoot: string, levelPath: string, group: GroupIndex): Group {
  const groupPath = `${levelPath}/${group.folder}`;
  const decks = group.decks.map((deck) => loadDeck(contentRoot, groupPath, deck));
  return { folder: group.folder, title: group.title, decks };
}

// Every group of a level, in the order of the index.
export function loadLevel(contentRoot: string, subjectPath: string, level: LevelIndex): Level {
  const levelPath = `${subjectPath}/${level.folder}`;
  const groups = level.groups.map((group) => loadGroup(contentRoot, levelPath, group));
  return { folder: level.folder, title: level.title, groups };
}

// Every level of a subject, from the subject's own index.json.
export function loadSubject(contentRoot: string, folder: string): Subject {
  const index = readJson(join(contentRoot, folder, 'index.json')) as SubjectIndex;
  const levels = index.levels.map((level) => loadLevel(contentRoot, folder, level));
  return { folder, title: index.title, levels };
}

// The whole content tree: every subject listed in content/index.json.
export function loadContent(contentRoot: string): Content {
  const index = readJson(join(contentRoot, 'index.json')) as { subjects: string[] };
  return { subjects: index.subjects.map((folder) => loadSubject(contentRoot, folder)) };
}
