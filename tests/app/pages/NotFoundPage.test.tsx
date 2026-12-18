import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NotFoundPage } from '../../../src/app/pages/NotFoundPage';

describe('NotFoundPage', () => {
  it('says the page was not found, in Portuguese', () => {
    render(<NotFoundPage />);

    expect(screen.getByRole('heading').textContent).toBe('Página não encontrada');
  });

  it('has a link to the homepage, ./ by default', () => {
    render(<NotFoundPage />);

    const link = screen.getByRole('link', { name: 'Voltar ao início' });
    expect(link.getAttribute('href')).toBe('./');
  });

  it('links to the given address', () => {
    render(<NotFoundPage homeHref="#/python/basic/variables/types" />);

    expect(screen.getByRole('link').getAttribute('href')).toBe('#/python/basic/variables/types');
  });
});
