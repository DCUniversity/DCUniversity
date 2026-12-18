import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SectionSlide } from '../../../../src/app/components/layouts/SectionSlide';

describe('SectionSlide', () => {
  it('shows only the title and the footer', () => {
    render(<SectionSlide title="Seção" footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('Seção');
    expect(screen.getByText('Rodapé')).toBeTruthy();
  });
});
