import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OutputBlock } from '../../../../src/app/components/blocks/OutputBlock';

describe('OutputBlock', () => {
  it('draws the label Saída and one line per line of output, in order', () => {
    const { container } = render(<OutputBlock lines={['Olá, mundo!', 'Nível: 3']} />);

    expect(container.querySelector('.slide-output-label')?.textContent).toBe('Saída');
    const lines = [...container.querySelectorAll('.slide-output-line')];
    expect(lines.map((line) => line.textContent)).toEqual(['Olá, mundo!', 'Nível: 3']);
  });

  it('keeps an empty line as a line of its own, so it keeps its height', () => {
    const { container } = render(<OutputBlock lines={['Bom dia!', '', 'Até amanhã!']} />);

    const lines = [...container.querySelectorAll('.slide-output-line')];
    expect(lines).toHaveLength(3);
    expect(lines[1].textContent).toBe('');
    expect(lines[1].getAttribute('data-empty')).toBe('true');
  });

  it('draws the text as written, with its spaces, and with no colors', () => {
    const { container } = render(<OutputBlock lines={['  recuo', '*sem negrito*']} />);

    const lines = [...container.querySelectorAll('.slide-output-line')];
    expect(lines.map((line) => line.textContent)).toEqual(['  recuo', '*sem negrito*']);
    expect(container.querySelector('.slide-output span, .slide-output code')).toBeNull();
  });
});
