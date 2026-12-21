import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { SubjectIndex } from '../../types/content';
import { ContentError } from '../errors/ContentError.ts';

// Entries of a folder, sorted. A folder that does not exist has none.
const entriesOf = (dir: string) =>
  existsSync(dir) ? readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)) : [];

// Names of the folders inside a folder (hidden ones, starting with a dot, are skipped).
export function listFolders(dir: string): string[] {
  return entriesOf(dir)
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name);
}

// Names of the .md files inside a folder, without the extension.
export function listDeckFiles(dir: string): string[] {
  return entriesOf(dir)
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name.slice(0, -'.md'.length));
}

// Fails on the first folder or deck file in relativeDir that the index does not list.
// ignored names (such as "images") are skipped.
export function checkUnlisted(
  contentRoot: string,
  relativeDir: string,
  listed: string[],
  kind: 'folder' | 'deck',
  ignored: string[] = [],
): void {
  const dir = join(contentRoot, relativeDir);
  const found = kind === 'folder' ? listFolders(dir) : listDeckFiles(dir);
  const unlisted = found.find((name) => !listed.includes(name) && !ignored.includes(name));
  if (unlisted === undefined) return;

  const prefix = relativeDir === '' ? '' : `${relativeDir}/`;
  const path = kind === 'folder' ? `${prefix}${unlisted}` : `${prefix}${unlisted}.md`;
  const what = kind === 'folder' ? 'folder' : 'deck file';
  throw new ContentError(path, `This ${what} is not listed in the index. List it, or delete it.`);
}

// The folders of content/ must all be subjects listed in content/index.json.
export function checkRootFolders(contentRoot: string, subjects: string[]): void {
  checkUnlisted(contentRoot, '', subjects, 'folder');
}

// The folders and deck files of one subject must all be listed in its index.
// "images" folders are skipped in the subject and in each group, and "exercises" folders in each group.
export function checkSubjectFolders(contentRoot: string, folder: string, index: SubjectIndex): void {
  checkUnlisted(contentRoot, folder, index.levels.map((level) => level.folder), 'folder', ['images']);
  for (const level of index.levels) {
    const levelPath = `${folder}/${level.folder}`;
    const groupFolders = level.groups.map((group) => group.folder);
    checkUnlisted(contentRoot, levelPath, groupFolders, 'folder');
    for (const group of level.groups) {
      const groupPath = `${levelPath}/${group.folder}`;
      checkUnlisted(contentRoot, groupPath, group.decks.map((deck) => deck.file), 'deck');
      checkUnlisted(contentRoot, groupPath, [], 'folder', ['images', 'exercises']);
    }
  }
}
