import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Runs } from '../../../../src/app/components/blocks/Runs';
import { run } from '../../../helpers/runs';

describe('Runs', () => {
  it('shows plain text without any wrapper element', () => {
    const { container } = render(<Runs runs={[run('Olá mundo')]} />);

    expect(container.textContent).toBe('Olá mundo');
    expect(container.querySelector('strong, em, code')).toBeNull();
  });

  it('draws bold text in a strong element', () => {
    const { container } = render(<Runs runs={[run('forte', { bold: true })]} />);

    expect(container.querySelector('strong')?.textContent).toBe('forte');
  });

  it('draws italic text in an em element', () => {
    const { container } = render(<Runs runs={[run('inclinado', { italic: true })]} />);

    expect(container.querySelector('em')?.textContent).toBe('inclinado');
  });

  it('draws inline code in a code element', () => {
    const { container } = render(<Runs runs={[run('x = 1', { code: true })]} />);

    expect(container.querySelector('code')?.textContent).toBe('x = 1');
  });

  it('draws bold and italic on the same words', () => {
    const { container } = render(<Runs runs={[run('os dois', { bold: true, italic: true })]} />);

    expect(container.querySelector('strong em, em strong')?.textContent).toBe('os dois');
  });

  it('keeps the runs in order', () => {
    const { container } = render(
      <Runs runs={[run('um '), run('dois', { bold: true }), run(' três')]} />,
    );

    expect(container.textContent).toBe('um dois três');
  });
});
