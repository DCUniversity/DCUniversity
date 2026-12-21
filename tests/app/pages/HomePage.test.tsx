import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadView, VIEW_KEY } from '../../../src/app/home/lastView';
import { HomePage } from '../../../src/app/pages/HomePage';
import { PROGRESS_KEY } from '../../../src/app/progress/progress';
import type { Content, DeckEntry, Group } from '../../../src/types/content';

const deck = (file: string, title: string): DeckEntry => ({
  id: `id-${file}`,
  file,
  title,
  authors: 'DCU',
  summary: ['x'],
  slides: [{ kind: 'section', title: 's' }, { kind: 'section', title: 't' }],
});
const group = (folder: string, title: string, decks: DeckEntry[]): Group => ({ folder, title, decks });

const content: Content = {
  subjects: [
    {
      folder: 'python',
      title: 'Python',
      levels: [
        {
          folder: 'basic',
          title: 'Básico',
          groups: [
            group('variables', 'Variáveis', [deck('types', 'Tipos'), deck('names', 'Nomes')]),
            group('loops', 'Laços', [deck('for', 'Laço for')]),
          ],
        },
      ],
    },
    {
      folder: 'math',
      title: 'Matemática',
      levels: [{ folder: 'first', title: 'Primeiro', groups: [group('sums', 'Somas', [deck('add', 'Somar')])] }],
    },
  ],
};

function fakeStorage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

function setup(options: { storage?: ReturnType<typeof fakeStorage>; content?: Content } = {}) {
  const storage = options.storage ?? fakeStorage();
  const onToggleTheme = vi.fn();
  const view = render(
    <HomePage
      content={options.content ?? content}
      siteName="Nome do site"
      shortName="DCU"
      storage={storage}
      theme="light"
      onToggleTheme={onToggleTheme}
    />,
  );
  return { ...view, storage, onToggleTheme };
}

const heading = (container: HTMLElement) => container.querySelector('h1')?.textContent;
const deckNames = (container: HTMLElement) =>
  [...container.querySelectorAll('.home-deck-name')].map((e) => e.textContent);

beforeEach(() => {
  window.localStorage.clear();
});

describe('HomePage', () => {
  it('opens the first group of the first subject on a first visit', () => {
    const { container } = setup();

    expect(container.querySelector('.home-tab-current')?.textContent).toBe('Python');
    expect(container.querySelector('.home-group-current')?.textContent).toContain('Variáveis');
    expect(heading(container)).toBe('Variáveis');
    expect(deckNames(container)).toEqual(['Tipos', 'Nomes']);
  });

  it('opens the subject and group saved from the last visit', () => {
    const storage = fakeStorage();
    storage.setItem(VIEW_KEY, JSON.stringify({ subject: 'python', level: 'basic', group: 'loops' }));

    const { container } = setup({ storage });

    expect(heading(container)).toBe('Laços');
    expect(deckNames(container)).toEqual(['Laço for']);
  });

  it('shows the progress that was saved: a done deck and the percentages', () => {
    const storage = fakeStorage();
    storage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ 'id-types': { slide: 2, seen: [1, 2], done: true } }),
    );

    const { container } = setup({ storage });

    expect(container.querySelector('.home-marker-done')).not.toBeNull();
    // 2 of the 4 slides of the group Variáveis; 2 of the 6 slides of the level
    expect(container.querySelector('.home-group-current .home-percent')?.textContent).toBe('50%');
    expect(container.querySelector('.home-level-head .home-percent')?.textContent).toBe('33%');
  });

  it('resets the progress from the settings panel: percentages return to 0 and the name stays', () => {
    const storage = fakeStorage();
    storage.setItem(
      PROGRESS_KEY,
      JSON.stringify({ 'id-types': { slide: 2, seen: [1, 2], done: true } }),
    );
    storage.setItem('dcu.name', 'Ana');
    const { container } = setup({ storage });
    expect(container.querySelector('.home-marker-done')).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Configurações' }));
    fireEvent.click(screen.getByRole('button', { name: 'Zerar progresso' }));
    fireEvent.click(screen.getByRole('button', { name: 'Zerar' }));

    expect(container.querySelector('.home-marker-done')).toBeNull();
    expect(container.querySelector('.home-group-current .home-percent')?.textContent).toBe('0%');
    expect(storage.getItem(PROGRESS_KEY)).toBe('{}');
    expect(storage.getItem('dcu.name')).toBe('Ana');
  });

  it('shows the decks of another group when it is clicked, and remembers it', () => {
    const { container, storage } = setup();

    fireEvent.click(screen.getByRole('button', { name: /Laços/ }));

    expect(heading(container)).toBe('Laços');
    expect(deckNames(container)).toEqual(['Laço for']);
    expect(loadView(storage)).toEqual({ subject: 'python', level: 'basic', group: 'loops' });
  });

  it('shows the first group of another subject when its tab is clicked, and remembers it', () => {
    const { container, storage } = setup();

    fireEvent.click(screen.getByRole('button', { name: 'Matemática' }));

    expect(container.querySelector('.home-tab-current')?.textContent).toBe('Matemática');
    expect(container.querySelector('.home-level-name')?.textContent).toBe('Primeiro');
    expect(heading(container)).toBe('Somas');
    expect(loadView(storage)).toEqual({ subject: 'math', level: 'first', group: 'sums' });
  });

  it('shows only the levels of the chosen subject', () => {
    const { container } = setup();

    expect([...container.querySelectorAll('.home-level-name')].map((e) => e.textContent)).toEqual([
      'Básico',
    ]);
  });

  it('shows the site name in the footer', () => {
    const { container } = setup();

    expect(container.querySelector('.home-footer')?.textContent).toBe('Nome do site');
  });

  it('passes the theme button on', () => {
    const { onToggleTheme } = setup();

    fireEvent.click(screen.getByRole('button', { name: 'Mudar para o tema escuro' }));

    expect(onToggleTheme).toHaveBeenCalledTimes(1);
  });

  it('says so when there is no content yet', () => {
    const { container } = setup({ content: { subjects: [] } });

    expect(container.textContent).toContain('Ainda não há conteúdo.');
  });

  it('works for a subject that has no groups', () => {
    const empty: Content = { subjects: [{ folder: 'a', title: 'A', levels: [] }] };

    const { container } = setup({ content: empty });

    expect(container.querySelector('.home-tab-current')?.textContent).toBe('A');
    expect(container.querySelectorAll('.home-deck')).toHaveLength(0);
  });
});
