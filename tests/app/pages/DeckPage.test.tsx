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

  it('stays on the last slide when clicked again', () => {
    const { container } = render(<DeckPage deck={deck} footer="Rodapé" />);
    const frame = container.querySelector('.slide-frame')!;

    fireEvent.click(frame);
    fireEvent.click(frame);
    fireEvent.click(frame);

    expect(screen.getByRole('heading').textContent).toBe('Seção');
  });
});
