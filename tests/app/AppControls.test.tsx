import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../../src/app/App';
import { THEME_KEY } from '../../src/app/theme/theme';
import type { Content, DeckEntry } from '../../src/types/content';

const deckEntry = (file: string, title: string): DeckEntry => ({
  id: `id-${file}`,
  file,
  title,
  authors: 'DCU',
  summary: ['Um ponto'],
  slides: [{ kind: 'normal', title: `${title} um`, body: [] }],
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

const heading = () => screen.getByRole('heading').textContent;

beforeEach(() => {
  window.localStorage.clear();
  window.localStorage.setItem('dcu.debug', '1'); // these tests open any deck, so the lock is off
  window.history.replaceState(null, '', '/');
  document.documentElement.removeAttribute('data-theme');
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App theme', () => {
  it('uses the computer setting when nothing was chosen, and puts it on the page', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));

    render(<App content={content} footer="R" />);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('switches and saves the theme from the theme button', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    render(<App content={content} footer="R" />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    fireEvent.click(screen.getByRole('button', { name: 'Mudar para o tema escuro' }));

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem(THEME_KEY)).toBe('dark');
  });

  it('keeps the saved choice over the computer setting', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    window.localStorage.setItem(THEME_KEY, 'light');

    render(<App content={content} footer="R" />);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('keeps the theme when moving to another deck', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: false }));
    render(<App content={content} footer="R" />);
    fireEvent.click(screen.getByRole('button', { name: 'Mudar para o tema escuro' }));

    act(() => {
      window.location.hash = '#/python/basic/variables/names';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(heading()).toBe('Nomes');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});

describe('App home', () => {
  it('goes to the homepage from the home button', () => {
    window.location.hash = '#/python/basic/variables/names';
    const { container } = render(<App content={content} footer="R" />);
    expect(heading()).toBe('Nomes');

    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'Voltar ao início' }));
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(heading()).toBe('Variáveis');
    expect(container.querySelector('.home')).not.toBeNull();
    expect(window.location.hash).toBe('#/');
  });

  it('does the same on Esc', () => {
    window.location.hash = '#/python/basic/variables/names';
    const { container } = render(<App content={content} footer="R" />);

    act(() => {
      fireEvent.keyDown(window, { key: 'Escape' });
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(container.querySelector('.home')).not.toBeNull();
  });

  it('shows the progress made in a deck when coming back to the homepage', () => {
    window.location.hash = '#/python/basic/variables/names';
    const { container } = render(<App content={content} footer="R" />);
    fireEvent.click(container.querySelector('.slide-frame')!); // from the cover to the slide

    act(() => {
      fireEvent.keyDown(window, { key: 'Escape' });
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    // the only slide of "Nomes" was seen
    expect(container.querySelector('.home-group-current .home-percent')?.textContent).toBe('50%');
  });
});
