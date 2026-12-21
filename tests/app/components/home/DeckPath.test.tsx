import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DeckPath } from '../../../../src/app/components/home/DeckPath';
import type { Progress } from '../../../../src/app/progress/progress';
import type { DeckEntry, Group } from '../../../../src/types/content';

const deck = (file: string, title: string): DeckEntry => ({
  id: `id-${file}`,
  file,
  title,
  authors: 'DCU',
  summary: ['x'],
  slides: [{ kind: 'section', title: 's' }],
});

const group: Group = {
  folder: 'variables',
  title: 'Variáveis',
  decks: [deck('types', 'Tipos de dados'), deck('names', 'Nomes'), deck('more', 'Mais')],
};

const finished = (...ids: string[]): Progress =>
  Object.fromEntries(ids.map((id) => [`id-${id}`, { slide: 1, seen: [1], done: true }]));

// `debug` turns the lock off, for the tests that are not about it.
const show = (progress: Progress = {}, shown: Group = group, debug = false) =>
  render(<DeckPath subject="python" level="basic" group={shown} progress={progress} debug={debug} />);

describe('DeckPath', () => {
  it('shows the title of the group as the main heading', () => {
    const { container } = show();

    expect(container.querySelector('h1')?.textContent).toBe('Variáveis');
  });

  it('shows the decks in order, each with its name', () => {
    const { container } = show();

    const names = [...container.querySelectorAll('.home-deck-name')].map((e) => e.textContent);
    expect(names).toEqual(['Tipos de dados', 'Nomes', 'Mais']);
  });

  it('opens a deck from its marker, at the address of the deck', () => {
    const { container } = show({}, group, true);

    const links = [...container.querySelectorAll('a.home-deck')].map((a) => a.getAttribute('href'));
    expect(links).toEqual([
      '#/python/basic/variables/types',
      '#/python/basic/variables/names',
      '#/python/basic/variables/more',
    ]);
  });

  it('shows the number of the deck in the group on a marker that is not done', () => {
    const { container } = show({}, group, true);

    const numbers = [...container.querySelectorAll('.home-marker')].map((e) => e.textContent);
    expect(numbers).toEqual(['1', '2', '3']);
  });

  it('gives a done deck a filled marker with a check mark instead of the number', () => {
    const { container } = show(finished('types'));

    const marker = container.querySelectorAll('.home-marker')[0];
    expect(marker.classList.contains('home-marker-done')).toBe(true);
    expect(marker.querySelector('.lucide-check')).not.toBeNull();
    expect(marker.textContent).toBe('');
  });

  it('puts the accent outline on the first deck that is not done, and only on it', () => {
    const { container } = show(finished('types', 'more'));

    const current = [...container.querySelectorAll('.home-marker')].map((e) =>
      e.classList.contains('home-marker-current'),
    );
    expect(current).toEqual([false, true, false]);
  });

  it('has no outlined marker when every deck is done', () => {
    const { container } = show(finished('types', 'names', 'more'));

    expect(container.querySelectorAll('.home-marker-current')).toHaveLength(0);
  });

  it('locks a deck whose previous deck is not done: a lock icon, no number, and no link', () => {
    const { container } = show(finished('types'));

    const decks = [...container.querySelectorAll('.home-decks > .home-deck')];
    expect(decks.map((e) => e.tagName)).toEqual(['A', 'A', 'DIV']);
    const locked = decks[2];
    expect(locked.classList.contains('home-deck-locked')).toBe(true);
    expect(locked.getAttribute('href')).toBeNull();
    expect(locked.querySelector('.home-marker-locked svg')).not.toBeNull();
    expect(locked.querySelector('.home-marker')?.textContent).toBe('');
    expect(locked.querySelector('.home-deck-name')?.textContent).toBe('Mais');
  });

  it('keeps the first deck open and locks every later deck when nothing is done', () => {
    const { container } = show();

    expect(container.querySelectorAll('.home-decks > a.home-deck')).toHaveLength(1);
    expect(container.querySelectorAll('.home-marker-locked')).toHaveLength(2);
  });

  it('opens a deck again once the deck before it is done', () => {
    const { container } = show(finished('types', 'names'));

    expect(container.querySelectorAll('.home-marker-locked')).toHaveLength(0);
    expect(container.querySelectorAll('.home-decks > a.home-deck')).toHaveLength(3);
  });

  it('locks nothing in debug mode', () => {
    const { container } = render(
      <DeckPath subject="python" level="basic" group={group} progress={{}} debug />,
    );

    expect(container.querySelectorAll('.home-marker-locked')).toHaveLength(0);
    expect(container.querySelectorAll('.home-decks > a.home-deck')).toHaveLength(3);
  });

  it('shows only the title for a group with no decks', () => {
    const { container } = show({}, { folder: 'g', title: 'Vazio', decks: [] });

    expect(container.querySelector('h1')?.textContent).toBe('Vazio');
    expect(container.querySelectorAll('.home-deck')).toHaveLength(0);
  });

  it('puts the decks in one column with no lines between them', () => {
    const { container } = show();

    const column = container.querySelector('.home-decks')!;
    expect(column.querySelectorAll(':scope > .home-deck')).toHaveLength(3);
    expect(container.querySelectorAll('hr, svg.home-connector')).toHaveLength(0);
  });
});
