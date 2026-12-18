import type { Content, DeckIndex, SubjectIndex } from '../../types/content';
import { ContentError } from '../errors/ContentError.ts';

const isBlank = (value: string | undefined) => value === undefined || value.trim() === '';

// Every deck needs an id and authors. The index is hand-written JSON, so any field can be missing.
export function checkDeckFields(deck: Partial<DeckIndex>, indexFile: string): void {
  const name = deck.file ?? '(no file name)';
  if (isBlank(deck.id)) {
    throw new ContentError(
      indexFile,
      `The deck "${name}" has no id. Every deck needs a short random id, e.g. "k7f3qa".`,
    );
  }
  if (isBlank(deck.authors)) {
    throw new ContentError(indexFile, `The deck "${name}" has no authors. Every deck needs "authors".`);
  }
  checkSummary(deck.summary, name, indexFile);
}

// The most sentences that fit in the recap list of the end screen (docs/specs/design/slides.md).
const MAX_SUMMARY_ITEMS = 6;

// The summary is the recap list of the end screen: one to six sentences.
function checkSummary(summary: unknown, name: string, indexFile: string): void {
  if (!Array.isArray(summary) || summary.length === 0) {
    throw new ContentError(
      indexFile,
      `The deck "${name}" has no summary. Every deck needs "summary", a list of short sentences saying what it covers.`,
    );
  }
  const bad = summary.findIndex((item) => typeof item !== 'string' || item.trim() === '');
  if (bad !== -1) {
    throw new ContentError(
      indexFile,
      `The deck "${name}" has an empty summary item, or one that is not text (item ${bad + 1}). Every item must be a sentence.`,
    );
  }
  if (summary.length > MAX_SUMMARY_ITEMS) {
    throw new ContentError(
      indexFile,
      `The deck "${name}" has ${summary.length} summary items, but at most ${MAX_SUMMARY_ITEMS} fit on the end screen.`,
    );
  }
}

// Checks every deck of a subject's index.
export function checkSubjectIndex(index: SubjectIndex, indexFile: string): void {
  for (const level of index.levels) {
    for (const group of level.groups) {
      for (const deck of group.decks) checkDeckFields(deck, indexFile);
    }
  }
}

// No two decks, anywhere in the content, may share an id.
export function checkUniqueIds(content: Content): void {
  const seen = new Map<string, string>();
  for (const subject of content.subjects) {
    for (const level of subject.levels) {
      for (const group of level.groups) {
        for (const deck of group.decks) {
          const path = `${subject.folder}/${level.folder}/${group.folder}/${deck.file}`;
          const other = seen.get(deck.id);
          if (other !== undefined) {
            throw new ContentError(
              `${subject.folder}/index.json`,
              `The id "${deck.id}" is used by two decks: ${other} and ${path}. Every id must be unique.`,
            );
          }
          seen.set(deck.id, path);
        }
      }
    }
  }
}
