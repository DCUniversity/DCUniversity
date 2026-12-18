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
} from '../../types/content';
import { parseDeck } from '../deck/parseDeck.ts';
import { ContentError } from '../errors/ContentError.ts';
import { toProblem } from '../errors/deckProblem.ts';
import { checkRootFolders, checkSubjectFolders } from './checkFolders.ts';
import { checkSubjectIndex, checkUniqueIds } from './checkIndex.ts';
import { imageFinder } from './findImage.ts';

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
// With keepDeckErrors (the dev server), a deck that cannot be read does not throw: it comes back
// with no slides and its problem in `error`, so the other decks keep working.
export function loadDeck(
  contentRoot: string,
  groupPath: string,
  entry: DeckIndex,
  keepDeckErrors = false,
): DeckEntry {
  try {
    return readDeck(contentRoot, groupPath, entry);
  } catch (error) {
    const problem = keepDeckErrors ? toProblem(error) : undefined;
    if (problem === undefined) throw error;
    return { ...entry, slides: [], error: problem };
  }
}

function readDeck(contentRoot: string, groupPath: string, entry: DeckIndex): DeckEntry {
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
export function loadGroup(
  contentRoot: string,
  levelPath: string,
  group: GroupIndex,
  keepDeckErrors = false,
): Group {
  const groupPath = `${levelPath}/${group.folder}`;
  const decks = group.decks.map((deck) => loadDeck(contentRoot, groupPath, deck, keepDeckErrors));
  return { folder: group.folder, title: group.title, decks };
}

// Every group of a level, in the order of the index.
export function loadLevel(
  contentRoot: string,
  subjectPath: string,
  level: LevelIndex,
  keepDeckErrors = false,
): Level {
  const levelPath = `${subjectPath}/${level.folder}`;
  const groups = level.groups.map((group) =>
    loadGroup(contentRoot, levelPath, group, keepDeckErrors),
  );
  return { folder: level.folder, title: level.title, groups };
}

// Every level of a subject, from the subject's own index.json.
// The index and the subject's folders are checked first.
export function loadSubject(contentRoot: string, folder: string, keepDeckErrors = false): Subject {
  const index = readJson(join(contentRoot, folder, 'index.json')) as SubjectIndex;
  checkSubjectIndex(index, `${folder}/index.json`);
  checkSubjectFolders(contentRoot, folder, index);
  const levels = index.levels.map((level) => loadLevel(contentRoot, folder, level, keepDeckErrors));
  return { folder, title: index.title, levels };
}

// The whole content tree: every subject listed in content/index.json.
// Fails on a folder that is not a listed subject, and on an id used by two decks. Only the errors
// of single decks can be kept (keepDeckErrors); a problem in an index or a folder always throws.
export function loadContent(contentRoot: string, keepDeckErrors = false): Content {
  const index = readJson(join(contentRoot, 'index.json')) as { subjects: string[] };
  checkRootFolders(contentRoot, index.subjects);
  const content = {
    subjects: index.subjects.map((folder) => loadSubject(contentRoot, folder, keepDeckErrors)),
  };
  checkUniqueIds(content);
  return content;
}
