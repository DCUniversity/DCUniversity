import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NormalSlide } from '../../../../src/app/components/layouts/NormalSlide';
import { run } from '../../../helpers/runs';

const paragraph = (text: string) => ({ kind: 'paragraph' as const, runs: [run(text)] });

describe('NormalSlide', () => {
  it('shows the title, description and paragraphs in order', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        description={[run('Descrição.')]}
        body={[paragraph('Primeiro.'), paragraph('Segundo.')]}
        footer="Rodapé"
      />,
    );

    expect(screen.getByRole('heading').textContent).toBe('Título');
    expect(container.querySelector('.slide-description')?.textContent).toBe('Descrição.');
    const paragraphs = [...container.querySelectorAll('.slide-paragraph')].map(
      (element) => element.textContent,
    );
    expect(paragraphs).toEqual(['Primeiro.', 'Segundo.']);
  });

  it('works with a title only', () => {
    const { container } = render(<NormalSlide title="Título" body={[]} footer="Rodapé" />);

    expect(screen.getByRole('heading').textContent).toBe('Título');
    expect(container.querySelector('.slide-description')).toBeNull();
  });

  it('draws formatted text in the description', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        description={[run('Um '), run('forte', { bold: true })]}
        body={[]}
        footer="Rodapé"
      />,
    );

    expect(container.querySelector('.slide-description strong')?.textContent).toBe('forte');
  });

  it('draws a list in the body, after the paragraphs before it', () => {
    const list = {
      kind: 'list' as const,
      ordered: false,
      items: [{ runs: [run('Item um')], children: [] }],
    };
    const { container } = render(
      <NormalSlide title="Título" body={[paragraph('Antes.'), list]} footer="Rodapé" />,
    );

    const body = container.querySelector('.slide-body')!;
    expect([...body.children].map((element) => element.tagName)).toEqual(['P', 'UL']);
    expect(body.querySelector('ul li')?.textContent).toBe('Item um');
  });

  it('draws an image in the body', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        body={[{ kind: 'image', alt: 'Uma caixa', src: '/assets/caixa.svg' }]}
        footer="Rodapé"
      />,
    );

    expect(container.querySelector('.slide-body > img.slide-image')?.getAttribute('alt')).toBe(
      'Uma caixa',
    );
  });

  it('draws a code block and large code in the body, in order', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        body={[
          { kind: 'code', lines: [[{ text: 'x = 1', light: '#000000', dark: '#ffffff' }]] },
          { kind: 'large', lines: [[{ text: 'y = 2', light: '#000000', dark: '#ffffff' }]] },
        ]}
        footer="Rodapé"
      />,
    );

    const body = container.querySelector('.slide-body')!;
    expect([...body.children].map((element) => element.className)).toEqual([
      'slide-code',
      'slide-large',
    ]);
  });

  it('draws a table, cards, a callout and big text in the body, in order', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        body={[
          { kind: 'table', header: [[run('A')]], rows: [[[run('1')]]] },
          { kind: 'cards', cards: [{ values: ['1'] }] },
          { kind: 'callout', type: 'tip', paragraphs: [[run('Dica.')]] },
          { kind: 'text', paragraphs: [[run('Grande.')]] },
        ]}
        footer="Rodapé"
      />,
    );

    const body = container.querySelector('.slide-body')!;
    expect([...body.children].map((element) => element.className)).toEqual([
      'slide-table',
      'slide-cards',
      'slide-callout slide-callout-tip',
      'slide-bigtext',
    ]);
  });
});

describe('NormalSlide output', () => {
  it('draws an output block under the code it belongs to', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        body={[
          { kind: 'code', lines: [[]] },
          { kind: 'output', lines: ['Olá, mundo!'] },
        ]}
        footer="Rodapé"
      />,
    );

    const body = container.querySelector('.slide-body')!;
    // The code and its output are one pair, so they can sit side by side.
    expect([...body.children].map((element) => element.className)).toEqual(['slide-code-output']);
    const pair = body.querySelector('.slide-code-output')!;
    expect([...pair.children].map((element) => element.className)).toEqual([
      'slide-code',
      'slide-output',
    ]);
    expect(body.querySelector('.slide-output-line')?.textContent).toBe('Olá, mundo!');
  });

  it('also pairs an output with a large code block, and each code with its own output', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        body={[
          { kind: 'large', lines: [[]] },
          { kind: 'output', lines: ['1'] },
          { kind: 'code', lines: [[]] },
          { kind: 'output', lines: ['2'] },
        ]}
        footer="Rodapé"
      />,
    );

    const pairs = container.querySelectorAll('.slide-body > .slide-code-output');
    expect(pairs).toHaveLength(2);
    expect(pairs[0].querySelector('.slide-output-line')?.textContent).toBe('1');
    expect(pairs[1].querySelector('.slide-output-line')?.textContent).toBe('2');
  });

  it('leaves an output that does not follow code in the body, as it was', () => {
    const { container } = render(
      <NormalSlide
        title="Título"
        body={[paragraph('Texto.'), { kind: 'output', lines: ['x'] }]}
        footer="Rodapé"
      />,
    );

    const body = container.querySelector('.slide-body')!;
    expect([...body.children].map((element) => element.className)).toEqual([
      'slide-paragraph',
      'slide-output',
    ]);
  });

  it('keeps a code block alone when no output follows it', () => {
    const { container } = render(
      <NormalSlide title="Título" body={[{ kind: 'code', lines: [[]] }]} footer="Rodapé" />,
    );

    expect(container.querySelector('.slide-code-output')).toBeNull();
    expect(container.querySelector('.slide-body > .slide-code')).not.toBeNull();
  });
});

describe('NormalSlide steps', () => {
  const listBlock = {
    kind: 'list' as const,
    ordered: false,
    items: [
      { runs: [run('Um')], children: [] },
      { runs: [run('Dois')], children: [] },
    ],
  };
  const codeBlock = {
    kind: 'code' as const,
    lines: [[], []],
    steps: {
      mode: 'reveal' as const,
      steps: [
        { line: 1, variables: [] },
        { line: 2, variables: [] },
      ],
    },
  };
  const hiddenItems = (container: HTMLElement) =>
    container.querySelectorAll('li.slide-step-hidden').length;
  const hiddenLines = (container: HTMLElement) =>
    container.querySelectorAll('.slide-code-line.slide-step-hidden').length;

  it('shows everything when no step is given', () => {
    const { container } = render(
      <NormalSlide title="T" body={[listBlock, codeBlock]} footer="R" />,
    );

    expect(hiddenItems(container)).toBe(0);
    expect(hiddenLines(container)).toBe(0);
  });

  it('shows nothing of the steps before the first one, but the paragraphs always', () => {
    const { container } = render(
      <NormalSlide
        title="T"
        body={[paragraph('Sempre'), listBlock, codeBlock]}
        step={0}
        footer="R"
      />,
    );

    expect(screen.getByText('Sempre')).toBeTruthy();
    expect(hiddenItems(container)).toBe(2);
    expect(hiddenLines(container)).toBe(2);
  });

  it('runs the blocks top to bottom: the list finishes before the code starts', () => {
    const middle = render(
      <NormalSlide title="T" body={[listBlock, codeBlock]} step={1} footer="R" />,
    );
    expect(hiddenItems(middle.container)).toBe(1);
    expect(hiddenLines(middle.container)).toBe(2);
    middle.unmount();

    const later = render(
      <NormalSlide title="T" body={[listBlock, codeBlock]} step={3} footer="R" />,
    );
    expect(hiddenItems(later.container)).toBe(0);
    expect(hiddenLines(later.container)).toBe(1);
  });

  it('keeps a block with no steps that comes after stepped blocks hidden until their last step', () => {
    const body = [listBlock, paragraph('Depois da lista')];
    const hiddenAfter = (container: HTMLElement) =>
      container.querySelectorAll('.slide-step-hidden:not(li)').length;

    const early = render(<NormalSlide title="T" body={body} step={1} footer="R" />);
    expect(hiddenAfter(early.container)).toBe(1);
    early.unmount();

    const last = render(<NormalSlide title="T" body={body} step={2} footer="R" />);
    expect(hiddenAfter(last.container)).toBe(0);
    expect(screen.getByText('Depois da lista')).toBeTruthy();
  });

  it('shows a block with no steps that comes before the stepped blocks from the start', () => {
    const { container } = render(
      <NormalSlide title="T" body={[paragraph('Antes'), listBlock]} step={0} footer="R" />,
    );

    expect(container.querySelectorAll('.slide-step-hidden:not(li)')).toHaveLength(0);
  });

  it('shows all the steps of every block at the last step', () => {
    const { container } = render(
      <NormalSlide title="T" body={[listBlock, codeBlock]} step={4} footer="R" />,
    );

    expect(hiddenItems(container)).toBe(0);
    expect(hiddenLines(container)).toBe(0);
  });
});
