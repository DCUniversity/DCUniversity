import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CoverSlide } from '../../../../src/app/components/layouts/CoverSlide';

describe('CoverSlide', () => {
  it('shows the title, subtitle, authors and footer', () => {
    render(
      <CoverSlide title="Tipos" subtitle="Os tipos básicos" authors="Autores" footer="Rodapé" />,
    );

    expect(screen.getByRole('heading').textContent).toBe('Tipos');
    expect(screen.getByText('Os tipos básicos')).toBeTruthy();
    expect(screen.getByText('Autores')).toBeTruthy();
    expect(screen.getByText('Rodapé')).toBeTruthy();
  });

  it('leaves out the subtitle when there is none', () => {
    const { container } = render(<CoverSlide title="Tipos" authors="Autores" footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('Tipos');
    expect(container.querySelector('.slide-subtitle')).toBeNull();
  });
});
