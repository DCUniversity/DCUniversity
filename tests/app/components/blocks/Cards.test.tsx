import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Cards } from '../../../../src/app/components/blocks/Cards';

const cards = [
  { values: ['1', '2'], name: 'Inteiros', code: 'int(n)' },
  { values: ['só valor'] },
  { values: ['x'], name: 'Só nome' },
];

describe('Cards', () => {
  it('draws one card per entry, in order', () => {
    const { container } = render(<Cards cards={cards} />);

    expect(container.querySelectorAll('.slide-card')).toHaveLength(3);
  });

  it('draws each value of a card as its own item, in order', () => {
    const { container } = render(<Cards cards={cards} />);

    const first = container.querySelectorAll('.slide-card')[0];
    const values = [...first.querySelectorAll('.slide-card-value')];
    expect(values.map((value) => value.textContent)).toEqual(['1', '2']);
  });

  it('draws the name and the code name under the card', () => {
    const { container } = render(<Cards cards={cards} />);

    const group = container.querySelectorAll('.slide-card-group')[0];
    expect(group.querySelector('.slide-card-name')?.textContent).toBe('Inteiros');
    expect(group.querySelector('.slide-card-code')?.textContent).toBe('int(n)');
  });

  it('draws no name or code name for a card that has none', () => {
    const { container } = render(<Cards cards={cards} />);

    const group = container.querySelectorAll('.slide-card-group')[1];
    expect(group.querySelector('.slide-card-name')).toBeNull();
    expect(group.querySelector('.slide-card-code')).toBeNull();
  });

  it('draws a card with a name but no code name', () => {
    const { container } = render(<Cards cards={cards} />);

    const group = container.querySelectorAll('.slide-card-group')[2];
    expect(group.querySelector('.slide-card-name')?.textContent).toBe('Só nome');
    expect(group.querySelector('.slide-card-code')).toBeNull();
  });

  it('draws the values exactly as written, with no Markdown formatting', () => {
    const { container } = render(<Cards cards={[{ values: ['*2*'] }]} />);

    expect(container.querySelector('.slide-card-value')?.textContent).toBe('*2*');
    expect(container.querySelector('em')).toBeNull();
  });
});
