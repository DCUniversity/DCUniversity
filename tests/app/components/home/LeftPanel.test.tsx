import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LeftPanel } from '../../../../src/app/components/home/LeftPanel';
import type { Progress } from '../../../../src/app/progress/progress';
import type { DeckEntry, Group, Level } from '../../../../src/types/content';

const deck = (id: string, count: number): DeckEntry => ({
  id,
  file: id,
  title: id,
  authors: 'DCU',
  summary: ['x'],
  slides: Array.from({ length: count }, () => ({ kind: 'section' as const, title: 's' })),
});
const group = (folder: string, title: string, decks: DeckEntry[]): Group => ({ folder, title, decks });

const levels: Level[] = [
  {
    folder: 'basic',
    title: 'Básico',
    groups: [group('variables', 'Variáveis', [deck('a', 10)]), group('loops', 'Laços', [deck('b', 10)])],
  },
  { folder: 'advanced', title: 'Intermediário', groups: [group('classes', 'Classes', [deck('c', 4)])] },
];

function setup(progress: Progress = {}, current = { level: 'basic', group: 'variables' }) {
  const onSelectGroup = vi.fn();
  const view = render(
    <LeftPanel levels={levels} progress={progress} current={current} onSelectGroup={onSelectGroup} />,
  );
  return { ...view, onSelectGroup };
}

const done = (count: number): Progress => ({
  a: { slide: count, seen: [count], done: true },
});

describe('LeftPanel', () => {
  it('stacks every level with its name', () => {
    const { container } = setup();

    const names = [...container.querySelectorAll('.home-level-name')].map((e) => e.textContent);
    expect(names).toEqual(['Básico', 'Intermediário']);
  });

  it('shows the percentage of each level and a bar that is that full', () => {
    const progress: Progress = { a: { slide: 5, seen: [1, 2, 3, 4, 5], done: false } };
    const { container } = setup(progress);

    const first = container.querySelectorAll('.home-level')[0];
    // 5 of the 20 slides of the level
    expect(first.querySelector('.home-percent')?.textContent).toBe('25%');
    expect((first.querySelector('.home-bar-fill') as HTMLElement).style.width).toBe('25%');
  });

  it('shows 0% and an empty bar when nothing was seen', () => {
    const { container } = setup();

    const level = container.querySelectorAll('.home-level')[1];
    expect(level.querySelector('.home-percent')?.textContent).toBe('0%');
    expect((level.querySelector('.home-bar-fill') as HTMLElement).style.width).toBe('0%');
  });

  it('shows only the groups of a level under it, never decks', () => {
    const { container } = setup();

    const first = container.querySelectorAll('.home-level')[0];
    expect([...first.querySelectorAll('.home-group')].map((e) => e.getAttribute('aria-label') ?? e.textContent)).toEqual([
      expect.stringContaining('Variáveis'),
      expect.stringContaining('Laços'),
    ]);
    expect(container.textContent).not.toContain('a0');
  });

  it("shows each group's percentage", () => {
    const progress: Progress = { a: { slide: 5, seen: [1, 2, 3, 4, 5], done: false } };
    const { container } = setup(progress);

    const variables = container.querySelector('.home-group')!;
    expect(variables.querySelector('.home-percent')?.textContent).toBe('50%');
  });

  it('replaces the percentage of a finished group with a check mark', () => {
    const { container } = setup(done(10));

    const variables = container.querySelector('.home-group')!;
    expect(variables.querySelector('.home-percent')).toBeNull();
    expect(variables.querySelector('.lucide-check')).not.toBeNull();
  });

  it('still shows the percentage of a finished level', () => {
    const progress: Progress = {
      a: { slide: 10, seen: [10], done: true },
      b: { slide: 10, seen: [10], done: true },
    };
    const { container } = setup(progress);

    const level = container.querySelectorAll('.home-level')[0];
    expect(level.querySelector('.home-level-head .home-percent')?.textContent).toBe('100%');
  });

  it('highlights the chosen group only', () => {
    const { container } = setup({}, { level: 'basic', group: 'loops' });

    const chosen = [...container.querySelectorAll('.home-group')].map((e) => [
      e.classList.contains('home-group-current'),
      e.getAttribute('aria-current'),
    ]);
    expect(chosen).toEqual([
      [false, null],
      [true, 'true'],
      [false, null],
    ]);
  });

  it('tells which level and group were chosen when a group is clicked', () => {
    const { onSelectGroup } = setup();

    fireEvent.click(screen.getByRole('button', { name: /Classes/ }));

    expect(onSelectGroup).toHaveBeenCalledWith('advanced', 'classes');
  });

  it('works with no chosen group', () => {
    const { container } = render(
      <LeftPanel levels={levels} progress={{}} current={undefined} onSelectGroup={() => {}} />,
    );

    expect(container.querySelectorAll('.home-group-current')).toHaveLength(0);
  });
});
