// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { contentModule } from '../../../src/compiler/content/contentModule';
import type { Content, DeckEntry } from '../../../src/types/content';
import type { Block } from '../../../src/types/slide';

const deck = (body: Block[]): DeckEntry => ({
  id: 'k7f3qa',
  file: 'types',
  title: 'Tipos',
  authors: 'DCU',
  summary: ['Algo'],
  slides: [{ kind: 'normal', title: 'Um', body }],
});

const contentOf = (body: Block[]): Content => ({
  subjects: [
    {
      folder: 'python',
      title: 'Python',
      levels: [
        {
          folder: 'basic',
          title: 'Básico',
          groups: [{ folder: 'variables', title: 'V', decks: [deck(body)] }],
        },
      ],
    },
  ],
});

const image = (alt: string, src: string): Block => ({ kind: 'image', alt, src });

// Runs the module text the way a bundler would: the imports are given as values.
function evaluate(source: string, imports: Record<string, string>) {
  const expression = source.slice(source.indexOf('export default ') + 'export default '.length);
  return new Function(...Object.keys(imports), `return ${expression.replace(/;\s*$/, '')}`)(
    ...Object.values(imports),
  );
}

describe('contentModule', () => {
  it('exports the content as the default export, with no import when there is no image', () => {
    const content = contentOf([{ kind: 'paragraph', runs: [] }]);

    const source = contentModule(content);

    expect(source.startsWith('export default ')).toBe(true);
    expect(source).not.toContain('import ');
    expect(evaluate(source, {})).toEqual(content);
  });

  it('imports an image file and puts the import where the address was', () => {
    const source = contentModule(contentOf([image('Uma caixa', 'C:\\conteudo\\caixa.svg')]));

    expect(source).toContain('import image0 from "C:/conteudo/caixa.svg";');
    expect(source).not.toContain('C:\\\\conteudo');
    const content = evaluate(source, { image0: '/assets/caixa-3f9a1c.svg' });
    const block = content.subjects[0].levels[0].groups[0].decks[0].slides[0].body[0];
    expect(block).toEqual({ kind: 'image', alt: 'Uma caixa', src: '/assets/caixa-3f9a1c.svg' });
  });

  it('imports a file used twice only once', () => {
    const source = contentModule(contentOf([image('A', '/c/a.svg'), image('B', '/c/a.svg')]));

    expect(source.match(/^import /gm)).toHaveLength(1);
  });

  it('gives different files different imports, in the order they appear', () => {
    const source = contentModule(contentOf([image('A', '/c/a.svg'), image('B', '/c/b.png')]));

    expect(source).toContain('import image0 from "/c/a.svg";');
    expect(source).toContain('import image1 from "/c/b.png";');
    const content = evaluate(source, { image0: 'one', image1: 'two' });
    const body = content.subjects[0].levels[0].groups[0].decks[0].slides[0].body;
    expect(body.map((block: { src: string }) => block.src)).toEqual(['one', 'two']);
  });

  it('does not touch text that only looks like an image address', () => {
    const content = contentOf([{ kind: 'paragraph', runs: [{ text: '@@image:0@@', bold: false, italic: false, code: false }] }]);

    expect(evaluate(contentModule(content), {})).toEqual(content);
  });
});
