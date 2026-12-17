import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Callout } from '../../../../src/app/components/blocks/Callout';
import { run } from '../../../helpers/runs';

describe('Callout', () => {
  it.each([
    ['tip', 'Dica'],
    ['warning', 'Atenção'],
    ['mistake', 'Erro comum'],
    ['note', 'Nota'],
  ] as const)('shows the label of the type %s as %s, with its class', (type, label) => {
    const { container } = render(<Callout type={type} paragraphs={[[run('Texto.')]]} />);

    expect(container.querySelector(`.slide-callout.slide-callout-${type}`)).not.toBeNull();
    expect(container.querySelector('.slide-callout-label')?.textContent).toBe(label);
  });

  it('draws every paragraph, in order, after the label', () => {
    const { container } = render(
      <Callout type="tip" paragraphs={[[run('Um.')], [run('Dois.')]]} />,
    );

    const paragraphs = [...container.querySelectorAll('.slide-callout-text')];
    expect(paragraphs.map((paragraph) => paragraph.textContent)).toEqual(['Um.', 'Dois.']);
  });

  it('draws formatted text inside a paragraph', () => {
    const { container } = render(
      <Callout type="note" paragraphs={[[run('forte', { bold: true })]]} />,
    );

    expect(container.querySelector('.slide-callout-text strong')?.textContent).toBe('forte');
  });
});
