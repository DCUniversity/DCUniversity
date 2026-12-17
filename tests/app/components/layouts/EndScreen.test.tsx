import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EndScreen } from '../../../../src/app/components/layouts/EndScreen';

describe('EndScreen', () => {
  it('shows the deck title as its heading', () => {
    render(<EndScreen title="Tipos de dados" onRestart={() => {}} footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('Tipos de dados');
  });

  it('has a home link and a restart button', () => {
    render(<EndScreen title="Tipos" onRestart={() => {}} footer="Rodapé" />);

    expect(screen.getByRole('link', { name: 'Voltar ao início' }).getAttribute('href')).toBe('./');
    expect(screen.getByRole('button', { name: 'Recomeçar' })).toBeTruthy();
  });

  it('links home to the given address', () => {
    render(<EndScreen title="Tipos" onRestart={() => {}} homeHref="/inicio" footer="Rodapé" />);

    expect(screen.getByRole('link', { name: 'Voltar ao início' }).getAttribute('href')).toBe(
      '/inicio',
    );
  });

  it('calls onRestart when the restart button is clicked', () => {
    const onRestart = vi.fn();
    render(<EndScreen title="Tipos" onRestart={onRestart} footer="Rodapé" />);

    fireEvent.click(screen.getByRole('button', { name: 'Recomeçar' }));

    expect(onRestart).toHaveBeenCalledTimes(1);
  });

  it('does not let a click on its buttons reach the slide behind it', () => {
    const onSlideClick = vi.fn();
    render(
      <div onClick={onSlideClick}>
        <EndScreen title="Tipos" onRestart={() => {}} footer="Rodapé" />
      </div>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Recomeçar' }));
    fireEvent.click(screen.getByRole('link', { name: 'Voltar ao início' }));

    expect(onSlideClick).not.toHaveBeenCalled();
  });

  it('shows the footer', () => {
    render(<EndScreen title="Tipos" onRestart={() => {}} footer="Rodapé" />);

    expect(screen.getByText('Rodapé')).toBeTruthy();
  });
});
