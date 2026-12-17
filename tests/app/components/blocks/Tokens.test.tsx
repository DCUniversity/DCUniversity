import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tokens } from '../../../../src/app/components/blocks/Tokens';
import { lineOf } from '../../../helpers/code';

describe('Tokens', () => {
  it('draws one span per piece, with its text, in order', () => {
    const { container } = render(<Tokens line={lineOf('for', ' n ', 'in')} />);

    const pieces = [...container.querySelectorAll('span.token')];
    expect(pieces.map((piece) => piece.textContent)).toEqual(['for', ' n ', 'in']);
  });

  it('gives each piece its light and dark colors as CSS variables', () => {
    const { container } = render(
      <Tokens line={[{ text: 'for', light: '#d73a49', dark: '#f97583' }]} />,
    );

    const style = container.querySelector('span.token')?.getAttribute('style') ?? '';
    expect(style).toContain('--light: #d73a49');
    expect(style).toContain('--dark: #f97583');
  });

  it('draws nothing for a blank line', () => {
    const { container } = render(<Tokens line={[]} />);

    expect(container.querySelectorAll('span.token')).toHaveLength(0);
  });
});
