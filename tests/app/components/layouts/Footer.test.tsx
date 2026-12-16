import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from '../../../../src/app/components/layouts/Footer';

describe('Footer', () => {
  it('shows the text it is given', () => {
    render(<Footer text="Rodapé" />);

    expect(screen.getByText('Rodapé')).toBeTruthy();
  });

  it('is marked as the slide footer, so the CSS can place it', () => {
    const { container } = render(<Footer text="Rodapé" />);

    expect(container.querySelector('.slide-footer')?.textContent).toBe('Rodapé');
  });
});
