// @vitest-environment node
import type { Heading } from 'mdast';
import { beforeAll, describe, expect, it } from 'vitest';
import { initHighlighter } from '../../../src/compiler/deck/highlightCode';
import {
  buildSlide,
  checkDeckStart,
  parseDeck,
  readTitle,
  splitSlides,
} from '../../../src/compiler/deck/parseDeck';
import type { DeckError } from '../../../src/compiler/errors/DeckError';
import { textOfLines } from '../../helpers/code';
import { readTestDeck as read } from '../../helpers/testDecks';
import { errorFrom, firstNode, position, treeOf } from '../../helpers/markdown';
import { run } from '../../helpers/runs';
import { int } from '../../helpers/values';

beforeAll(initHighlighter);

function errorOf(path: string): DeckError {
  return errorFrom(() => parseDeck(read(path), path));
}

describe('checkDeckStart', () => {
  it('accepts a deck that starts with a level 1 heading', () => {
    expect(() => checkDeckStart(treeOf('# Título'), 'a.md')).not.toThrow();
  });

  it('rejects an empty deck', () => {
    const error = errorFrom(() => checkDeckStart(treeOf(''), 'a.md'));

    expect(error.reason).toBe('A deck must contain at least one slide.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects anything before the first level 1 heading', () => {
    const error = errorFrom(() => checkDeckStart(treeOf('Texto\n\n# Título'), 'a.md'));

    expect(error.reason).toBe(
      'A deck must start with a level 1 heading (#). Nothing may come before it.',
    );
  });

  it('rejects a level 2 heading as the first thing', () => {
    const error = errorFrom(() => checkDeckStart(treeOf('## Título'), 'a.md'));

    expect(error.reason).toBe(
      'A deck must start with a level 1 heading (#). Nothing may come before it.',
    );
  });
});

describe('readTitle', () => {
  it('returns the text of a level 1 heading', () => {
    expect(readTitle(firstNode('# Título') as Heading, 'a.md')).toBe('Título');
  });

  it('returns the title without formatting marks', () => {
    expect(readTitle(firstNode('# **Muito** título') as Heading, 'a.md')).toBe('Muito título');
  });

  it('rejects headings of level 2 and below', () => {
    const error = errorFrom(() => readTitle(firstNode('## Título') as Heading, 'a.md'));

    expect(error.reason).toBe(
      'Headings of level 2 and below are not allowed inside a slide. Split the slide.',
    );
  });

  it('rejects an empty title', () => {
    const error = errorFrom(() => readTitle(firstNode('#') as Heading, 'a.md'));

    expect(error.reason).toBe('A slide must have a title.');
  });
});

describe('splitSlides', () => {
  it('gives each heading the nodes that follow it, up to the next heading', () => {
    const slides = splitSlides(treeOf('# Um\n\nTexto.\n\n- item\n\n# Dois\n\n# Três\n\nFim.'));

    expect(slides.map((slide) => slide.heading.depth)).toEqual([1, 1, 1]);
    expect(slides.map((slide) => slide.nodes.map((node) => node.type))).toEqual([
      ['paragraph', 'list'],
      [],
      ['paragraph'],
    ]);
  });

  it('keeps the headings in the order of the file', () => {
    const slides = splitSlides(treeOf('# A\n\n# B\n\n# C'));

    expect(slides.map((slide) => slide.heading.position?.start.line)).toEqual([1, 3, 5]);
  });

  it('gives no slide for a deck with no heading', () => {
    expect(splitSlides(treeOf(''))).toEqual([]);
  });
});

describe('buildSlide', () => {
  const paragraph = (text: string) => ({ kind: 'paragraph' as const, runs: [run(text)] });
  const list = { kind: 'list' as const, ordered: false, items: [] };

  it('makes a section slide when there is no body', () => {
    expect(buildSlide('Seção', [])).toEqual({ kind: 'section', title: 'Seção' });
  });

  it('uses the first paragraph as the description', () => {
    expect(buildSlide('Título', [paragraph('Descrição.')])).toEqual({
      kind: 'normal',
      title: 'Título',
      description: [run('Descrição.')],
      body: [],
    });
  });

  it('keeps the other blocks, in order, as the body', () => {
    const slide = buildSlide('Título', [paragraph('Descrição.'), paragraph('Um.'), list]);

    expect(slide).toEqual({
      kind: 'normal',
      title: 'Título',
      description: [run('Descrição.')],
      body: [paragraph('Um.'), list],
    });
  });

  it('has no description when the first block is a list', () => {
    expect(buildSlide('Título', [list, paragraph('Depois.')])).toEqual({
      kind: 'normal',
      title: 'Título',
      body: [list, paragraph('Depois.')],
    });
  });
});

describe('parseDeck', () => {
  it('reads sections and normal slides', () => {
    const deck = parseDeck(read('valid/basic.md'), 'valid/basic.md');

    expect(deck.slides).toEqual([
      {
        kind: 'normal',
        title: 'Variáveis',
        description: [run('Variáveis guardam valores.')],
        body: [{ kind: 'paragraph', runs: [run('Segundo parágrafo.')] }],
      },
      { kind: 'section', title: 'Seção' },
      {
        kind: 'normal',
        title: 'Outro',
        description: [run('Só a descrição.')],
        body: [],
      },
    ]);
  });

  it('reads bold, italics and code inside text', () => {
    const deck = parseDeck(read('valid/inline.md'), 'valid/inline.md');

    expect(deck.slides).toEqual([
      {
        kind: 'normal',
        title: 'Texto',
        description: [
          run('Uma frase com '),
          run('negrito', { bold: true }),
          run(', '),
          run('itálico', { italic: true }),
          run(', '),
          run('outro itálico', { italic: true }),
          run(', '),
          run('código', { code: true }),
          run(' e '),
          run('os dois', { bold: true, italic: true }),
          run('.'),
        ],
        body: [],
      },
    ]);
  });

  it('reads lists, with sub-items, after the description', () => {
    const deck = parseDeck(read('valid/lists.md'), 'valid/lists.md');

    const slide = deck.slides[0];
    expect(slide.kind === 'normal' && slide.description).toEqual([run('Descrição.')]);
    expect(slide.kind === 'normal' && slide.body).toEqual([
      {
        kind: 'list',
        ordered: false,
        items: [
          { runs: [run('Primeiro')], children: [] },
          {
            runs: [run('Segundo')],
            children: [
              { runs: [run('Filho um')], children: [] },
              { runs: [run('Filho dois')], children: [] },
            ],
          },
        ],
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          { runs: [run('Um')], children: [] },
          { runs: [run('Dois')], children: [] },
        ],
      },
    ]);
  });

  it('reads cards, a callout and big text, each as the body of its slide', () => {
    const deck = parseDeck(read('valid/blocks.md'), 'valid/blocks.md');

    expect(deck.slides).toEqual([
      {
        kind: 'normal',
        title: 'Cartões',
        description: [run('Descrição dos cartões.')],
        body: [
          {
            kind: 'cards',
            cards: [
              { values: ['1', '2'], name: 'Inteiros', code: 'int(n)' },
              { values: ['*texto*'] },
            ],
          },
        ],
      },
      {
        kind: 'normal',
        title: 'Aviso',
        description: [run('Descrição.')],
        body: [
          {
            kind: 'callout',
            type: 'mistake',
            paragraphs: [
              [run('Primeiro '), run('parágrafo', { bold: true }), run('.')],
              [run('Segundo parágrafo.')],
            ],
          },
        ],
      },
      {
        kind: 'normal',
        title: 'Pergunta',
        body: [
          {
            kind: 'text',
            paragraphs: [[run('Qual resultado de '), run('print(x)', { code: true }), run('?')]],
          },
        ],
      },
    ]);
  });

  it('reads an output block that comes after a code block, keeping its blank line', () => {
    const text = '# Saída\n\n```python\nprint("Oi")\nprint()\nprint("Tchau")\n```\n\n:::output\nOi\n\nTchau\n:::\n';

    const deck = parseDeck(text, 'a.md');

    const slide = deck.slides[0];
    const body = slide.kind === 'normal' ? slide.body : [];
    expect(body.map((block) => block.kind)).toEqual(['code', 'output']);
    expect(body[1]).toEqual({ kind: 'output', lines: ['Oi', '', 'Tchau'] });
  });

  it('reads code with its steps, and large code', () => {
    const deck = parseDeck(read('valid/code.md'), 'valid/code.md');

    const [code, large] = deck.slides;
    const codeBody = code.kind === 'normal' ? code.body[0] : undefined;
    const largeBody = large.kind === 'normal' ? large.body[0] : undefined;
    expect(deck.slides.map((slide) => slide.title)).toEqual(['Código', 'Grande']);
    expect(codeBody?.kind === 'code' && textOfLines(codeBody.lines)).toEqual([
      'total = 0',
      'for n in [1, 2, 3]:',
      '    total = total + n',
    ]);
    expect(codeBody?.kind === 'code' && codeBody.steps).toEqual({
      mode: 'highlight',
      steps: [
        { line: 1, variables: [{ name: 'total', value: int('0') }] },
        {
          line: 2,
          variables: [
            { name: 'total', value: int('0') },
            { name: 'n', value: int('1') },
          ],
        },
      ],
    });
    expect(largeBody?.kind === 'large' && textOfLines(largeBody.lines)).toEqual([
      "legume_top = 'Abóbora'",
    ]);
  });

  it('reads the four animation blocks, one per slide', () => {
    const deck = parseDeck(read('valid/animations.md'), 'valid/animations.md');

    const kinds = deck.slides.map((slide) => (slide.kind === 'normal' ? slide.body[0].kind : ''));
    expect(kinds).toEqual(['variables', 'listDiagram', 'dict', 'stack']);
  });

  it('rejects an animation value that is not valid Python, at its column', () => {
    const error = errorOf('broken/animation-value.md');

    expect(error.reason).toContain('"true" is not a valid value');
    expect(position(error)).toEqual([8, 3]);
  });

  it('rejects a mark outside the list, at the mark', () => {
    const error = errorOf('broken/animation-mark.md');

    expect(error.reason).toContain('The mark [5] is outside the list');
    expect(position(error)).toEqual([7, 6]);
  });

  it('rejects a stack variable that is not indented by two spaces', () => {
    const error = errorOf('broken/animation-stack.md');

    expect(error.reason).toBe('A variable inside a frame is indented by exactly two spaces.');
    expect(position(error)).toEqual([7, 1]);
  });

  it('reports the first error of the file, even when a later slide has an error too', () => {
    const error = errorOf('broken/error-order.md');

    expect(error.reason).toBe('Quotes (>) are not allowed.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a code block with no language', () => {
    const error = errorOf('broken/code-no-language.md');

    expect(error.reason).toContain('has no language');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a code block in another language', () => {
    const error = errorOf('broken/code-other-language.md');

    expect(error.reason).toBe('A code block must be marked python. "javascript" is not allowed.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a large block with more than three lines', () => {
    const error = errorOf('broken/large-too-long.md');

    expect(error.reason).toBe('A large block holds one to three lines of code.');
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects a steps block that follows no python block', () => {
    const error = errorOf('broken/steps-alone.md');

    expect(error.reason).toBe('A steps block must come right after a python block.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a steps block with no mode', () => {
    const error = errorOf('broken/steps-no-mode.md');

    expect(error.reason).toContain('A steps block needs a mode');
    expect(position(error)).toEqual([9, 1]);
  });

  it('rejects a step that names a line the code does not have, at that line', () => {
    const error = errorOf('broken/steps-bad-line.md');

    expect(error.reason).toBe('There is no code line 5. The code has 2 lines.');
    expect(position(error)).toEqual([14, 1]);
  });

  it('rejects a step variable written without =, at that line', () => {
    const error = errorOf('broken/steps-bad-variable.md');

    expect(error.reason).toContain('A variable must be written name=value');
    expect(position(error)).toEqual([11, 1]);
  });

  it('reads a table after the description', () => {
    const deck = parseDeck(read('valid/tables.md'), 'valid/tables.md');

    expect(deck.slides).toEqual([
      {
        kind: 'normal',
        title: 'Operadores',
        description: [run('Veja a tabela.')],
        body: [
          {
            kind: 'table',
            header: [[run('Símbolo')], [run('O que faz')], [run('Exemplo')]],
            rows: [
              [[run('+', { code: true })], [run('soma')], [run('2 + 3')]],
              [[run('*', { code: true })], [run('multiplica', { bold: true })], [run('2 * 3')]],
            ],
          },
        ],
      },
    ]);
  });

  it('reads an image that the finder knows', () => {
    const find = () => [{ path: '/fake/caixa.svg', label: 'fake/caixa.svg' }];

    const deck = parseDeck(read('valid/image.md'), 'valid/image.md', find);

    expect(deck.slides).toEqual([
      {
        kind: 'normal',
        title: 'Imagem',
        description: [run('Descrição.')],
        body: [{ kind: 'image', alt: 'Uma caixa', src: '/fake/caixa.svg' }],
      },
    ]);
  });

  it('rejects an image file that does not exist, at the image', () => {
    const error = errorOf('broken/image-missing.md');

    expect(error.reason).toContain('The image file "nada.svg" does not exist');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects an image with no description', () => {
    const error = errorOf('broken/image-no-alt.md');

    expect(error.reason).toContain('An image needs a description');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects an image given as a web address', () => {
    const error = errorOf('broken/image-address.md');

    expect(error.reason).toContain('An image is written by its file name only');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects an image of a type that is not allowed', () => {
    const error = errorOf('broken/image-type.md');

    expect(error.reason).toBe('The image type of "foto.gif" is not allowed. Use PNG, WebP or SVG.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects an image with a title', () => {
    const error = errorOf('broken/image-title.md');

    expect(error.reason).toBe('An image has no title text. Remove "um título".');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects an image inside the description text, at the image', () => {
    const error = errorOf('broken/image-in-text.md');

    expect(error.reason).toContain('Images are not allowed inside text');
    expect(position(error)).toEqual([3, 6]);
  });

  it('rejects a link inside a table cell, at the link', () => {
    const error = errorOf('broken/table-link.md');

    expect(error.reason).toBe(
      'Links are not allowed. Only bold, italics and inline code can be used.',
    );
    expect(position(error)).toEqual([7, 3]);
  });

  it('rejects a callout with a type that is not in the list', () => {
    const error = errorOf('broken/callout-bad-type.md');

    expect(error.reason).toBe(
      '"danger" is not a callout type. Use tip, warning, mistake or note.',
    );
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a list inside a callout, at the list', () => {
    const error = errorOf('broken/callout-list.md');

    expect(error.reason).toBe('A "callout" block can hold only paragraphs.');
    expect(position(error)).toEqual([6, 1]);
  });

  it('rejects an empty callout', () => {
    const error = errorOf('broken/callout-empty.md');

    expect(error.reason).toBe('A "callout" block cannot be empty.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a block that is never closed, instead of swallowing the rest of the deck', () => {
    const error = errorOf('broken/block-unclosed.md');

    expect(error.reason).toBe(
      'The "callout" block is never closed. Close it with ::: on its own line.',
    );
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a block name that is not in the catalog', () => {
    const error = errorOf('broken/block-unknown.md');

    expect(error.reason).toBe(
      'The block "banner" is not in the catalog. The blocks are: cards, callout, text, output.',
    );
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a card outside a cards block', () => {
    const error = errorOf('broken/card-outside-cards.md');

    expect(error.reason).toBe('A card must be inside a cards block.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a cards block with no card', () => {
    const error = errorOf('broken/cards-empty.md');

    expect(error.reason).toBe('A cards block needs at least one card.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects text inside a cards block, at the text', () => {
    const error = errorOf('broken/cards-bad-child.md');

    expect(error.reason).toBe('A cards block can hold only card blocks.');
    expect(position(error)).toEqual([6, 1]);
  });

  it('rejects a card with no value, at the card', () => {
    const error = errorOf('broken/card-no-values.md');

    expect(error.reason).toBe('A card needs at least one value.');
    expect(position(error)).toEqual([6, 1]);
  });

  it('rejects a setting that the block does not have', () => {
    const error = errorOf('broken/setting-unknown.md');

    expect(error.reason).toBe(
      'The setting "size" is not allowed in a "text" block. This block has no settings.',
    );
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a line that starts with two colons', () => {
    const error = errorOf('broken/leaf-directive.md');

    expect(error.reason).toContain('A line starting with :: is not allowed.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a colon followed by a name inside text, such as a time', () => {
    const error = errorOf('broken/text-directive.md');

    expect(error.reason).toContain('A colon followed by a letter or number');
    expect(position(error)).toEqual([3, 6]);
  });

  it('rejects a task list', () => {
    const error = errorOf('broken/task-list.md');

    expect(error.reason).toBe('A task list item ([ ] or [x]) is not allowed.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects a slide with an empty title, naming the position', () => {
    const error = errorOf('broken/empty-title.md');

    expect(error.reason).toBe('A slide must have a title.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects text before the first level 1 heading', () => {
    const error = errorOf('broken/before-first-heading.md');

    expect(error.reason).toBe(
      'A deck must start with a level 1 heading (#). Nothing may come before it.',
    );
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects headings of level 2 and below', () => {
    const error = errorOf('broken/level-two-heading.md');

    expect(error.reason).toBe(
      'Headings of level 2 and below are not allowed inside a slide. Split the slide.',
    );
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects content the reader does not support', () => {
    const error = errorOf('broken/unsupported-content.md');

    expect(error.reason).toBe('This kind of content is not supported yet (definition).');
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects a deck with no slide', () => {
    const error = errorOf('broken/empty.md');

    expect(error.reason).toBe('A deck must contain at least one slide.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a link, at the link', () => {
    const error = errorOf('broken/link.md');

    expect(error.reason).toBe(
      'Links are not allowed. Only bold, italics and inline code can be used.',
    );
    expect(position(error)).toEqual([3, 6]);
  });

  it('rejects a quote', () => {
    const error = errorOf('broken/quote.md');

    expect(error.reason).toBe('Quotes (>) are not allowed.');
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects a horizontal line', () => {
    const error = errorOf('broken/thematic-break.md');

    expect(error.reason).toBe('Horizontal lines (---) are not allowed.');
    expect(position(error)).toEqual([5, 1]);
  });

  it('rejects an HTML comment', () => {
    const error = errorOf('broken/html.md');

    expect(error.reason).toBe('Raw HTML, including comments, is not allowed.');
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects HTML inside a paragraph', () => {
    const error = errorOf('broken/inline-html.md');

    expect(error.reason).toBe('Raw HTML is not allowed.');
    expect(position(error)).toEqual([3, 7]);
  });

  it('rejects a list with three levels, at the third', () => {
    const error = errorOf('broken/list-too-deep.md');

    expect(error.reason).toBe('A list can have at most two levels.');
    expect(position(error)).toEqual([5, 5]);
  });

  it('rejects a second paragraph inside a list item', () => {
    const error = errorOf('broken/list-item-extra-block.md');

    expect(error.reason).toBe('A list item can hold only its text and one sub-list.');
    expect(position(error)).toEqual([5, 3]);
  });
});
