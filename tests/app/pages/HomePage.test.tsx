import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomePage } from '../../../src/app/pages/HomePage';

describe('HomePage', () => {
  it('shows the site name', () => {
    render(<HomePage />);

    expect(screen.getByRole('heading').textContent).toBe('DCU Computational University');
  });
});
