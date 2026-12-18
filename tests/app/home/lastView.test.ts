import { describe, expect, it } from 'vitest';
import {
  loadView,
  resolveView,
  saveView,
  savedViewOf,
  VIEW_KEY,
} from '../../../src/app/home/lastView';
import type { Content, Group, Level, Subject } from '../../../src/types/content';

const group = (folder: string): Group => ({ folder, title: folder, decks: [] });
const level = (folder: string, groups: Group[]): Level => ({ folder, title: folder, groups });
const subject = (folder: string, levels: Level[]): Subject => ({ folder, title: folder, levels });

const python = subject('python', [
  level('basic', [group('variables'), group('loops')]),
  level('advanced', [group('classes')]),
]);
const math = subject('math', [level('first', [group('sums')])]);
const content: Content = { subjects: [python, math] };

function fakeStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(VIEW_KEY, initial);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

describe('loadView and saveView', () => {
  it('is undefined when nothing was saved', () => {
    expect(loadView(fakeStorage())).toBeUndefined();
  });

  it('reads what saveView saved', () => {
    const storage = fakeStorage();
    const view = { subject: 'python', level: 'basic', group: 'loops' };

    saveView(storage, view);

    expect(loadView(storage)).toEqual(view);
  });

  it('ignores damaged or wrongly shaped data', () => {
    expect(loadView(fakeStorage('not json'))).toBeUndefined();
    expect(loadView(fakeStorage('[1,2]'))).toBeUndefined();
    expect(loadView(fakeStorage('{"subject":"python"}'))).toBeUndefined();
    expect(loadView(fakeStorage('{"subject":1,"level":"a","group":"b"}'))).toBeUndefined();
  });

  it('is undefined when reading throws, and saving does not throw when it is refused', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('full');
      },
    };

    expect(loadView(blocked)).toBeUndefined();
    expect(() => saveView(blocked, { subject: 'a', level: 'b', group: 'c' })).not.toThrow();
  });
});

describe('resolveView', () => {
  it('opens the first subject, level and group on a first visit', () => {
    const view = resolveView(content, undefined)!;

    expect(view.subject).toBe(python);
    expect(view.level).toBe(python.levels[0]);
    expect(view.group).toBe(python.levels[0].groups[0]);
  });

  it('opens the saved subject, level and group', () => {
    const view = resolveView(content, { subject: 'python', level: 'basic', group: 'loops' })!;

    expect(view.subject).toBe(python);
    expect(view.group).toBe(python.levels[0].groups[1]);
  });

  it('opens the group of another level when it was saved there', () => {
    const view = resolveView(content, { subject: 'python', level: 'advanced', group: 'classes' })!;

    expect(view.level).toBe(python.levels[1]);
    expect(view.group?.folder).toBe('classes');
  });

  it('falls back to the first group of the saved subject when the saved group is gone', () => {
    const view = resolveView(content, { subject: 'math', level: 'old', group: 'gone' })!;

    expect(view.subject).toBe(math);
    expect(view.group?.folder).toBe('sums');
  });

  it('falls back to the first subject when the saved subject is gone', () => {
    const view = resolveView(content, { subject: 'chemistry', level: 'a', group: 'b' })!;

    expect(view.subject).toBe(python);
    expect(view.group?.folder).toBe('variables');
  });

  it('skips a first level that has no groups', () => {
    const odd = subject('odd', [level('empty', []), level('real', [group('g')])]);

    const view = resolveView({ subjects: [odd] }, undefined)!;

    expect(view.level?.folder).toBe('real');
    expect(view.group?.folder).toBe('g');
  });

  it('gives a subject with levels but no groups no group, and one with no levels neither', () => {
    const noGroups = resolveView({ subjects: [subject('a', [level('l', [])])] }, undefined)!;
    expect(noGroups.level?.folder).toBe('l');
    expect(noGroups.group).toBeUndefined();

    const noLevels = resolveView({ subjects: [subject('b', [])] }, undefined)!;
    expect(noLevels.level).toBeUndefined();
    expect(noLevels.group).toBeUndefined();
  });

  it('is undefined when there are no subjects', () => {
    expect(resolveView({ subjects: [] }, undefined)).toBeUndefined();
  });
});

describe('savedViewOf', () => {
  it('names the subject, level and group by their folders', () => {
    const view = resolveView(content, { subject: 'python', level: 'basic', group: 'loops' })!;

    expect(savedViewOf(view)).toEqual({ subject: 'python', level: 'basic', group: 'loops' });
  });

  it('is undefined when the view has no group to remember', () => {
    const view = resolveView({ subjects: [subject('b', [])] }, undefined)!;

    expect(savedViewOf(view)).toBeUndefined();
  });
});
