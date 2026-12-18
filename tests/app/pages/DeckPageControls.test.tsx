import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DeckPage } from '../../../src/app/pages/DeckPage';
import type { DeckEntry } from '../../../src/types/content';

const deck: DeckEntry = {
  id: 'abc123',
  file: 'tipos',
  title: 'Tipos',
  authors: 'Autores',
  summary: ['Ponto'],
  slides: [
    { kind: 'normal', title: 'Primeiro', body: [] },
    { kind: 'normal', title: 'Segundo', body: [] },
  ],
};

const noStorage = { getItem: () => null, setItem: () => {} };
const heading = () => screen.getByRole('heading').textContent;

function setup(props: Partial<Parameters<typeof DeckPage>[0]> = {}) {
  return render(<DeckPage deck={deck} footer="Rodapé" storage={noStorage} {...props} />);
}

describe('DeckPage control bar', () => {
  it('shows the control bar', () => {
    const { container } = setup();

    expect(container.querySelector('.control-bar')).not.toBeNull();
  });

  it('moves forward and back with its buttons', () => {
    setup();
    expect(heading()).toBe('Tipos');

    fireEvent.click(screen.getByRole('button', { name: 'Próximo slide' }));
    expect(heading()).toBe('Primeiro');

    fireEvent.click(screen.getByRole('button', { name: 'Próximo slide' }));
    expect(heading()).toBe('Segundo');

    fireEvent.click(screen.getByRole('button', { name: 'Slide anterior' }));
    expect(heading()).toBe('Primeiro');
  });

  it('does not move twice when a button is clicked (the click does not reach the slide)', () => {
    setup();

    fireEvent.click(screen.getByRole('button', { name: 'Próximo slide' }));

    expect(heading()).toBe('Primeiro');
  });

  it('tells the page to go home from the home button and from Esc', () => {
    const onHome = vi.fn();
    setup({ onHome });

    fireEvent.click(screen.getByRole('button', { name: 'Voltar ao início' }));
    expect(onHome).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onHome).toHaveBeenCalledTimes(2);
  });

  it('tells the page to switch the theme, and shows the icon of where it goes', () => {
    const onToggleTheme = vi.fn();
    const { container, rerender } = setup({ theme: 'light', onToggleTheme });
    expect(container.querySelector('.lucide-moon')).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Mudar para o tema escuro' }));
    expect(onToggleTheme).toHaveBeenCalledTimes(1);

    rerender(<DeckPage deck={deck} footer="Rodapé" storage={noStorage} theme="dark" />);
    expect(container.querySelector('.lucide-sun')).not.toBeNull();
  });

  it('is not shown on the error page of a broken deck', () => {
    const broken: DeckEntry = {
      ...deck,
      slides: [],
      error: { file: 'tipos.md', line: 1, column: 1, reason: 'x' },
    };

    const { container } = setup({ deck: broken });

    expect(container.querySelector('.control-bar')).toBeNull();
  });
});
