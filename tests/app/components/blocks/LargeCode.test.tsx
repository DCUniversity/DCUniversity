import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LargeCode } from '../../../../src/app/components/blocks/LargeCode';
import { lineOf } from '../../../helpers/code';

describe('LargeCode', () => {
  it('draws one row per line, in order', () => {
    const { container } = render(<LargeCode lines={[lineOf('a = 1'), lineOf('b', ' = 2')]} />);

    const rows = [...container.querySelectorAll('.slide-large > .slide-large-line')];
    expect(rows.map((row) => row.textContent)).toEqual(['a = 1', 'b = 2']);
  });

  it('draws no line numbers', () => {
    const { container } = render(<LargeCode lines={[lineOf('a = 1')]} />);

    expect(container.querySelector('.slide-code-number')).toBeNull();
  });

  it('draws the colored pieces of a line', () => {
    const { container } = render(<LargeCode lines={[lineOf('a', ' = 1')]} />);

    expect(container.querySelectorAll('span.token')).toHaveLength(2);
  });
});
