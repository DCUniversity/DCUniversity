import type { Content, Group, Level, Subject } from '../../types/content';

// The subject and group the student last had open on the homepage, saved in the browser
// (docs/specs/site/saved-data.md, docs/specs/design/homepage.md, Opening).

// As saved: the folder names of the subject, level and group.
export interface SavedView {
  subject: string;
  level: string;
  group: string;
}

// What the homepage shows. A subject may have no levels, and a level no groups, so those are optional.
export interface View {
  subject: Subject;
  level?: Level;
  group?: Group;
}

export const VIEW_KEY = 'dcu.view';

function isSavedView(value: unknown): value is SavedView {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.subject === 'string' &&
    typeof entry.level === 'string' &&
    typeof entry.group === 'string'
  );
}

// Missing, unreadable or wrongly shaped data gives undefined, so a damaged save never breaks the site.
export function loadView(storage: Pick<Storage, 'getItem'>): SavedView | undefined {
  try {
    const saved: unknown = JSON.parse(storage.getItem(VIEW_KEY) ?? 'null');
    return isSavedView(saved) ? saved : undefined;
  } catch {
    return undefined;
  }
}

// Saving is best effort: a browser that refuses must not break the site.
export function saveView(storage: Pick<Storage, 'setItem'>, view: SavedView): void {
  try {
    storage.setItem(VIEW_KEY, JSON.stringify(view));
  } catch {
    // Nothing to do: the homepage still works, it only does not remember where it was.
  }
}

// The view to show. The saved one when it still exists; otherwise the first group of the saved
// subject (or of the first subject when that one is gone too). undefined when there are no subjects.
export function resolveView(content: Content, saved: SavedView | undefined): View | undefined {
  const subject =
    content.subjects.find((candidate) => candidate.folder === saved?.subject) ?? content.subjects[0];
  if (!subject) return undefined;

  const savedLevel = subject.levels.find((candidate) => candidate.folder === saved?.level);
  const savedGroup = savedLevel?.groups.find((candidate) => candidate.folder === saved?.group);
  if (savedLevel && savedGroup) return { subject, level: savedLevel, group: savedGroup };

  const level = subject.levels.find((candidate) => candidate.groups.length > 0);
  if (level) return { subject, level, group: level.groups[0] };
  return { subject, level: subject.levels[0] };
}

// The view as it is saved, or undefined when there is no group to remember.
export function savedViewOf(view: View): SavedView | undefined {
  if (!view.level || !view.group) return undefined;
  return { subject: view.subject.folder, level: view.level.folder, group: view.group.folder };
}
