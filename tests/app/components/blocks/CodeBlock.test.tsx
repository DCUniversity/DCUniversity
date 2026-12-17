import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CodeBlock } from '../../../../src/app/components/blocks/CodeBlock';
import { lineOf } from '../../../helpers/code';

const lines = [lineOf('total', ' = 0'), [], lineOf('print(total)')];

describe('CodeBlock', () => {
  it('draws one row per line, blank lines included, in order', () => {
    const { container } = render(<CodeBlock lines={lines} />);

    const rows = [...container.querySelectorAll('.slide-code > .slide-code-line')];
    expect(rows.map((row) => row.querySelector('.slide-code-text')?.textContent)).toEqual([
      'total = 0',
      '',
      'print(total)',
    ]);
  });

  it('numbers the lines from 1', () => {
    const { container } = render(<CodeBlock lines={lines} />);

    const numbers = [...container.querySelectorAll('.slide-code-number')];
    expect(numbers.map((number) => number.textContent)).toEqual(['1', '2', '3']);
  });

  it('draws the colored pieces of a line', () => {
    const { container } = render(<CodeBlock lines={lines} />);

    const first = container.querySelector('.slide-code-line .slide-code-text');
    expect([...first!.querySelectorAll('span.token')].map((piece) => piece.textContent)).toEqual([
      'total',
      ' = 0',
    ]);
  });
});
