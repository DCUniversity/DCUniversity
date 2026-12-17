import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BigText } from '../../../../src/app/components/blocks/BigText';
import { run } from '../../../helpers/runs';

describe('BigText', () => {
  it('draws every paragraph, in order', () => {
    const { container } = render(<BigText paragraphs={[[run('Um.')], [run('Dois.')]]} />);

    const paragraphs = [...container.querySelectorAll('.slide-bigtext > p')];
    expect(paragraphs.map((paragraph) => paragraph.textContent)).toEqual(['Um.', 'Dois.']);
  });

  it('draws inline code as code, so it can take the highlight color', () => {
    const { container } = render(
      <BigText paragraphs={[[run('Qual resultado de '), run('print(x)', { code: true })]]} />,
    );

    expect(container.querySelector('.slide-bigtext code')?.textContent).toBe('print(x)');
  });
});
