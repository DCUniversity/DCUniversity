import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { HomePage } from '../../../src/app/pages/HomePage';

// A different name than the real one, so the test fails if the name is hardcoded.
vi.mock('../../../src/config.json', () => ({
  default: {
    siteName: 'Nome de teste',
    footer: 'Rodapé de teste',
    homepageText: 'Texto de teste',
    language: 'pt-BR',
  },
}));

describe('HomePage', () => {
  it('shows the site name from the configuration', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading').textContent).toBe('Nome de teste');
  });
});
