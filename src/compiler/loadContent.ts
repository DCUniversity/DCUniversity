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
import { checkRootFolders, checkSubjectFolders } from './checkFolders.ts';
import { checkSubjectIndex, checkUniqueIds } from './checkIndex.ts';
import { ContentError } from './ContentError.ts';
import { imageFinder } from './findImage.ts';
import { parseDeck } from './parseDeck.ts';

// Reads and parses a JSON file. A missing or invalid file fails with a ContentError, naming the path.
export function readJson(path: string): unknown {
  if (!existsSync(path)) throw new ContentError(path, 'The file does not exist.');
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    throw new ContentError(path, 'The file is not valid JSON.');
  }
}

// One deck: its index data plus the slides read from its .md file.
// groupPath is the group folder, relative to contentRoot (e.g. python/basic/variables).
export function loadDeck(contentRoot: string, groupPath: string, entry: DeckIndex): DeckEntry {
  const relativePath = `${groupPath}/${entry.file}.md`;
  const path = join(contentRoot, relativePath);
  if (!existsSync(path)) {
    throw new ContentError(relativePath, 'The deck file listed in the index does not exist.');
  }
  const find = imageFinder(contentRoot, groupPath);
  const deck = parseDeck(readFileSync(path, 'utf8'), relativePath, find);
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
// The index and the subject's folders are checked first.
export function loadSubject(contentRoot: string, folder: string): Subject {
  const index = readJson(join(contentRoot, folder, 'index.json')) as SubjectIndex;
  checkSubjectIndex(index, `${folder}/index.json`);
  checkSubjectFolders(contentRoot, folder, index);
  const levels = index.levels.map((level) => loadLevel(contentRoot, folder, level));
  return { folder, title: index.title, levels };
}

// The whole content tree: every subject listed in content/index.json.
// Fails on a folder that is not a listed subject, and on an id used by two decks.
export function loadContent(contentRoot: string): Content {
  const index = readJson(join(contentRoot, 'index.json')) as { subjects: string[] };
  checkRootFolders(contentRoot, index.subjects);
  const content = { subjects: index.subjects.map((folder) => loadSubject(contentRoot, folder)) };
  checkUniqueIds(content);
  return content;
}
