import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from '../../src/app/App';
import type { Content, DeckEntry } from '../../src/types/content';

const run = (text: string) => ({ text, bold: false, italic: false, code: false });

const deckEntry = (file: string, title: string): DeckEntry => ({
  id: `id-${file}`,
  file,
  title,
  authors: 'DCU',
  summary: ['Um ponto'],
  slides: [
    { kind: 'normal', title: `${title} um`, description: [run('d')], body: [] },
    { kind: 'normal', title: `${title} dois`, body: [] },
  ],
});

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
            {
              folder: 'variables',
              title: 'Variáveis',
              decks: [deckEntry('types', 'Tipos'), deckEntry('names', 'Nomes')],
            },
          ],
        },
      ],
    },
  ],
};

const types = '#/python/basic/variables/types';
const heading = () => screen.getByRole('heading').textContent;
const frame = (container: HTMLElement) => container.querySelector('.slide-frame')!;

// Each test starts on a clean address with nothing saved, except debug mode (so any deck opens;
// the lock has its own tests at the end).
beforeEach(() => {
  window.localStorage.clear();
  window.localStorage.setItem('dcu.debug', '1');
  window.history.replaceState(null, '', '/');
});

describe('App', () => {
  it('shows the homepage when the address is empty, and leaves the address alone', () => {
    const { container } = render(<App content={content} footer="Rodapé" shortName="DCU" />);

    expect(heading()).toBe('Variáveis');
    expect(container.querySelector('.home-name')?.textContent).toBe('DCU');
    expect(container.querySelector('.home-footer')?.textContent).toBe('Rodapé');
    expect(window.location.hash).toBe('');
  });

  it('shows the homepage for #, #/ too, and uses the site name when there is no short name', () => {
    window.location.hash = '#/';

    const { container } = render(<App content={content} footer="Rodapé" />);

    expect(container.querySelector('.home-name')?.textContent).toBe('Rodapé');
  });

  it('opens a deck from its marker on the homepage', () => {
    const { container } = render(<App content={content} footer="Rodapé" />);

    const links = [...container.querySelectorAll('a.home-deck')].map((a) => a.getAttribute('href'));
    expect(links).toEqual([types, '#/python/basic/variables/names']);
  });

  it('shows the homepage with the content empty', () => {
    const { container } = render(<App content={{ subjects: [] }} footer="Rodapé" />);

    expect(container.textContent).toContain('Ainda não há conteúdo.');
  });

  it('opens the cover of the deck in the address', () => {
    window.location.hash = '#/python/basic/variables/names';

    render(<App content={content} footer="Rodapé" />);

    expect(heading()).toBe('Nomes');
  });

  it('opens the last slide seen when the address has no slide number', () => {
    window.localStorage.setItem(
      'dcu.progress',
      JSON.stringify({ 'id-names': { slide: 2, seen: [1, 2], done: true } }),
    );
    window.location.hash = '#/python/basic/variables/names';

    render(<App content={content} footer="Rodapé" />);

    expect(heading()).toBe('Nomes dois');
  });

  it('opens the slide in the address, whatever progress was saved', () => {
    window.localStorage.setItem(
      'dcu.progress',
      JSON.stringify({ 'id-types': { slide: 1, seen: [1], done: false } }),
    );
    window.location.hash = `${types}/2`;

    render(<App content={content} footer="Rodapé" />);

    expect(heading()).toBe('Tipos dois');
  });

  it('opens the last slide for a number past the end, and corrects the address', () => {
    window.location.hash = `${types}/40`;

    render(<App content={content} footer="Rodapé" />);

    expect(heading()).toBe('Tipos dois');
    expect(window.location.hash).toBe(`${types}/2`);
  });

  it('shows the not found page for an unknown deck, and for a broken address', () => {
    window.location.hash = '#/python/basic/variables/nothing';
    const first = render(<App content={content} footer="Rodapé" />);
    expect(heading()).toBe('Página não encontrada');
    first.unmount();

    window.location.hash = `${types}/zero`;
    render(<App content={content} footer="Rodapé" />);
    expect(heading()).toBe('Página não encontrada');
  });

  it('shows the not found page for any deck address when there are no decks at all', () => {
    window.location.hash = types;
    render(<App content={{ subjects: [] }} footer="Rodapé" />);

    expect(heading()).toBe('Página não encontrada');
  });

  it('rewrites the address in place as the student moves, with no new history entries', () => {
    window.location.hash = types;
    const { container } = render(<App content={content} footer="Rodapé" />);
    const before = window.history.length;

    fireEvent.click(frame(container));
    expect(window.location.hash).toBe(`${types}/1`);

    fireEvent.click(frame(container));
    expect(window.location.hash).toBe(`${types}/2`);
    expect(window.history.length).toBe(before);
  });

  it('writes the address without a number on the cover, and keeps the last slide on the end screen', () => {
    window.location.hash = `${types}/2`;
    const { container } = render(<App content={content} footer="Rodapé" />);

    fireEvent.click(frame(container)); // the end screen
    expect(window.location.hash).toBe(`${types}/2`);

    fireEvent.click(screen.getByRole('button', { name: 'Recomeçar' }));
    expect(window.location.hash).toBe(types);
  });

  it('links the end screen to the exercises zip of the open deck', () => {
    window.location.hash = `${types}/2`;
    const { container } = render(<App content={content} footer="Rodapé" />);
    fireEvent.click(frame(container)); // the end screen

    const link = screen.getByRole('link', { name: 'Baixar exercícios' });
    expect(link.getAttribute('href')).toBe('./exercises/python/basic/variables/types.zip');
    expect(link.getAttribute('download')).toBe('tipos-exercicios.zip');
  });

  it('links to the dark zip when the dark theme is on, with the same download name', () => {
    window.localStorage.setItem('dcu.theme', 'dark');
    window.location.hash = `${types}/2`;
    const { container } = render(<App content={content} footer="Rodapé" />);
    fireEvent.click(frame(container)); // the end screen

    const link = screen.getByRole('link', { name: 'Baixar exercícios' });
    expect(link.getAttribute('href')).toBe('./exercises/python/basic/variables/types.escuro.zip');
    expect(link.getAttribute('download')).toBe('tipos-exercicios.zip');
  });

  it('changes deck when the address changes (a pasted link, or the next deck button)', () => {
    window.location.hash = `${types}/2`;
    const { container } = render(<App content={content} footer="Rodapé" />);
    fireEvent.click(frame(container)); // the end screen

    fireEvent.click(screen.getByRole('link', { name: 'Próximo: Nomes' }));
    act(() => {
      window.location.hash = '#/python/basic/variables/names';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(heading()).toBe('Nomes');
  });

  it('opens a deck from a link with a slide even if the same deck was open before', () => {
    window.location.hash = `${types}/1`;
    render(<App content={content} footer="Rodapé" />);

    act(() => {
      window.location.hash = `${types}/2`;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(heading()).toBe('Tipos dois');
  });
});

describe('App deck lock', () => {
  const names = '#/python/basic/variables/names';

  beforeEach(() => {
    window.localStorage.removeItem('dcu.debug');
  });

  it('shows the homepage, and changes the address to #/, for the address of a locked deck', () => {
    window.location.hash = names;

    const { container } = render(<App content={content} footer="Rodapé" />);

    expect(container.querySelector('.home')).not.toBeNull();
    expect(window.location.hash).toBe('#/');
  });

  it('does the same when the locked address has a slide number', () => {
    window.location.hash = `${names}/2`;

    const { container } = render(<App content={content} footer="Rodapé" />);

    expect(container.querySelector('.home')).not.toBeNull();
    expect(window.location.hash).toBe('#/');
  });

  it('shows the first deck of a group without anything done', () => {
    window.location.hash = types;

    render(<App content={content} footer="Rodapé" />);

    expect(heading()).toBe('Tipos');
  });

  it('opens the second deck once the first one is done', () => {
    window.localStorage.setItem(
      'dcu.progress',
      JSON.stringify({ 'id-types': { slide: 2, seen: [1, 2], done: true } }),
    );
    window.location.hash = names;

    render(<App content={content} footer="Rodapé" />);

    expect(heading()).toBe('Nomes');
  });

  it('opens a locked deck in debug mode', () => {
    window.localStorage.setItem('dcu.debug', '1');
    window.location.hash = names;

    render(<App content={content} footer="Rodapé" />);

    expect(heading()).toBe('Nomes');
  });

  it('shows the locked deck on the homepage without a link', () => {
    const { container } = render(<App content={content} footer="Rodapé" />);

    const links = [...container.querySelectorAll('a.home-deck')].map((a) => a.getAttribute('href'));
    expect(links).toEqual([types]);
    expect(container.querySelectorAll('.home-marker-locked')).toHaveLength(1);
  });

  it('turns the lock off from the debug switch in the settings, and saves it', () => {
    const { container } = render(<App content={content} footer="Rodapé" />);

    fireEvent.click(screen.getByRole('button', { name: 'Configurações' }));
    fireEvent.click(screen.getByLabelText('Modo debug'));

    expect(window.localStorage.getItem('dcu.debug')).toBe('1');
    expect(container.querySelectorAll('a.home-deck')).toHaveLength(2);

    fireEvent.click(screen.getByLabelText('Modo debug'));

    expect(window.localStorage.getItem('dcu.debug')).toBe('0');
    expect(container.querySelectorAll('a.home-deck')).toHaveLength(1);
  });

  it('keeps debug mode when the progress is reset', () => {
    window.localStorage.setItem('dcu.debug', '1');
    const { container } = render(<App content={content} footer="Rodapé" />);

    fireEvent.click(screen.getByRole('button', { name: 'Configurações' }));
    fireEvent.click(screen.getByRole('button', { name: 'Zerar progresso' }));
    fireEvent.click(screen.getByRole('button', { name: 'Zerar' }));

    expect(window.localStorage.getItem('dcu.debug')).toBe('1');
    expect(container.querySelectorAll('a.home-deck')).toHaveLength(2);
  });
});
