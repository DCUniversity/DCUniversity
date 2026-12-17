import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ErrorPage } from '../../../src/app/pages/ErrorPage';

describe('ErrorPage', () => {
  it('shows the file, the line, the column and the reason of a deck error', () => {
    render(
      <ErrorPage
        problem={{ file: 'python/basic/variables/types.md', line: 12, column: 3, reason: 'Bad value.' }}
      />,
    );

    expect(screen.getByText('python/basic/variables/types.md')).toBeTruthy();
    expect(screen.getByText('12')).toBeTruthy();
    expect(screen.getByText('3')).toBeTruthy();
    expect(screen.getByText('Bad value.')).toBeTruthy();
  });

  it('labels each piece, so it is clear what is what', () => {
    const { container } = render(
      <ErrorPage problem={{ file: 'a.md', line: 1, column: 2, reason: 'Why.' }} />,
    );

    const labels = Array.from(container.querySelectorAll('dt')).map((label) => label.textContent);
    expect(labels).toEqual(['File', 'Line', 'Column', 'Reason']);
  });

  it('leaves out the line and the column when the problem has none', () => {
    const { container } = render(
      <ErrorPage problem={{ file: 'a/b.md', reason: 'The deck file listed in the index does not exist.' }} />,
    );

    const labels = Array.from(container.querySelectorAll('dt')).map((label) => label.textContent);
    expect(labels).toEqual(['File', 'Reason']);
  });

  it('says in the heading that the deck has an error', () => {
    render(<ErrorPage problem={{ file: 'a.md', reason: 'Why.' }} />);

    expect(screen.getByRole('heading').textContent).toBe('This deck has an error');
  });

  it('has a link back to the homepage, to the given address or to ./ by default', () => {
    const { rerender } = render(<ErrorPage problem={{ file: 'a.md', reason: 'Why.' }} />);
    expect(screen.getByRole('link').getAttribute('href')).toBe('./');
    expect(screen.getByRole('link').textContent).toBe('Back to the homepage');

    rerender(<ErrorPage problem={{ file: 'a.md', reason: 'Why.' }} homeHref="/inicio" />);
    expect(screen.getByRole('link').getAttribute('href')).toBe('/inicio');
  });

  it('keeps the exact text of the reason, such as quotes and brackets', () => {
    render(<ErrorPage problem={{ file: 'a.md', reason: "The mark ['x'] is outside the list." }} />);

    expect(screen.getByText("The mark ['x'] is outside the list.")).toBeTruthy();
  });
});
