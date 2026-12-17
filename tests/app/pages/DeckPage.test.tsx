import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DeckPage } from '../../../src/app/pages/DeckPage';
import type { DeckEntry } from '../../../src/types/content';

const deck: DeckEntry = {
  id: 'abc123',
  file: 'tipos',
  title: 'Tipos',
  subtitle: 'Os tipos básicos',
  authors: 'Autores',
  slides: [
    {
      kind: 'normal',
      title: 'Primeiro',
      description: [{ text: 'Descrição.', bold: false, italic: false, code: false }],
      body: [],
    },
    { kind: 'section', title: 'Seção' },
  ],
};

describe('DeckPage', () => {
  it('starts on the cover', () => {
    render(<DeckPage deck={deck} footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('Tipos');
  });

  it('goes to the next slide on each click', () => {
    const { container } = render(<DeckPage deck={deck} footer="Rodapé" />);
    const frame = container.querySelector('.slide-frame')!;

    fireEvent.click(frame);
    expect(screen.getByRole('heading').textContent).toBe('Primeiro');

    fireEvent.click(frame);
    expect(screen.getByRole('heading').textContent).toBe('Seção');
  });

  it('shows the error screen instead of the cover when the deck has an error', () => {
    const broken: DeckEntry = {
      ...deck,
      slides: [],
      error: { file: 'python/basic/variables/types.md', line: 4, column: 2, reason: 'Bad value.' },
    };

    render(<DeckPage deck={broken} footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('This deck has an error');
    expect(screen.getByText('Bad value.')).toBeTruthy();
    expect(screen.queryByText('Tipos')).toBeNull();
  });

  it('does not move on a click while the error screen is shown', () => {
    const broken: DeckEntry = { ...deck, slides: [], error: { file: 'a.md', reason: 'Why.' } };
    const { container } = render(<DeckPage deck={broken} footer="Rodapé" />);

    fireEvent.click(container);

    expect(screen.getByRole('heading').textContent).toBe('This deck has an error');
  });

  it('stays on the last slide when clicked again', () => {
    const { container } = render(<DeckPage deck={deck} footer="Rodapé" />);
    const frame = container.querySelector('.slide-frame')!;

    fireEvent.click(frame);
    fireEvent.click(frame);
    fireEvent.click(frame);

    expect(screen.getByRole('heading').textContent).toBe('Seção');
  });
});
