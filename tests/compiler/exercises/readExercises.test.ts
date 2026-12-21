// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { DeckError } from '../../../src/compiler/errors/DeckError';
import { readExercises } from '../../../src/compiler/exercises/readExercises';

const FILE = 'python/basic/x/exercises/deck.md';

function failure(markdown: string): DeckError {
  try {
    readExercises(markdown, FILE);
  } catch (error) {
    if (error instanceof DeckError) return error;
    throw error;
  }
  throw new Error('Expected a DeckError, but nothing was thrown.');
}

describe('readExercises', () => {
  it('reads each level 1 heading as a problem, with its title', () => {
    const doc = readExercises('# Um\n\nTexto.\n\n# Dois\n\nOutro.\n', FILE);
    expect(doc.problems.map((problem) => problem.title)).toEqual(['Um', 'Dois']);
  });

  it('reads paragraphs, sections and examples in order', () => {
    const doc = readExercises(
      '# Um\n\nEnunciado.\n\n## Entrada\n\nNada.\n\n## Exemplos\n\n### Exemplo 1\n\nTexto.\n',
      FILE,
    );
    expect(doc.problems[0].blocks).toEqual([
      { kind: 'paragraph', runs: [{ text: 'Enunciado.' }] },
      { kind: 'heading', level: 2, text: 'Entrada' },
      { kind: 'paragraph', runs: [{ text: 'Nada.' }] },
      { kind: 'heading', level: 2, text: 'Exemplos' },
      { kind: 'heading', level: 3, text: 'Exemplo 1' },
      { kind: 'paragraph', runs: [{ text: 'Texto.' }] },
    ]);
  });

  it('reads bold, italic and code inside a paragraph', () => {
    const doc = readExercises('# Um\n\nUse **negrito**, *itálico* e `código`.\n', FILE);
    expect(doc.problems[0].blocks[0]).toEqual({
      kind: 'paragraph',
      runs: [
        { text: 'Use ' },
        { text: 'negrito', bold: true },
        { text: ', ' },
        { text: 'itálico', italic: true },
        { text: ' e ' },
        { text: 'código', code: true },
        { text: '.' },
      ],
    });
  });

  it('reads bold text that holds code', () => {
    const doc = readExercises('# Um\n\n**Use `print`.**\n', FILE);
    expect(doc.problems[0].blocks[0]).toEqual({
      kind: 'paragraph',
      runs: [
        { text: 'Use ', bold: true },
        { text: 'print', bold: true, code: true },
        { text: '.', bold: true },
      ],
    });
  });

  it('reads numbered and bulleted lists', () => {
    const doc = readExercises('# Um\n\n1. a\n2. **b**\n\n- c\n- d\n', FILE);
    expect(doc.problems[0].blocks).toEqual([
      { kind: 'list', ordered: true, items: [[{ text: 'a' }], [{ text: 'b', bold: true }]] },
      { kind: 'list', ordered: false, items: [[{ text: 'c' }], [{ text: 'd' }]] },
    ]);
  });

  it('reads python and text code blocks', () => {
    const doc = readExercises('# Um\n\n```python\nprint(1)\n```\n\n```text\nsaída\n```\n', FILE);
    expect(doc.problems[0].blocks).toEqual([
      { kind: 'code', language: 'python', text: 'print(1)' },
      { kind: 'code', language: 'text', text: 'saída' },
    ]);
  });

  it('keeps blank lines and spaces inside a code block', () => {
    const doc = readExercises('# Um\n\n```text\n  a\n\nb  \n```\n', FILE);
    expect(doc.problems[0].blocks[0]).toEqual({ kind: 'code', language: 'text', text: '  a\n\nb  ' });
  });

  it('reads a table with a header row', () => {
    const doc = readExercises('# Um\n\n| A | B |\n|---|---|\n| 1 | `2` |\n', FILE);
    expect(doc.problems[0].blocks[0]).toEqual({
      kind: 'table',
      header: [[{ text: 'A' }], [{ text: 'B' }]],
      rows: [[[{ text: '1' }], [{ text: '2', code: true }]]],
    });
  });

  it('reads an empty document as no problems', () => {
    expect(readExercises('', FILE).problems).toEqual([]);
  });

  it('is not confused by a colon followed by a letter', () => {
    const doc = readExercises('# Um\n\nHora 10:30 e nome:Ana.\n', FILE);
    expect(doc.problems[0].blocks[0]).toEqual({
      kind: 'paragraph',
      runs: [{ text: 'Hora 10:30 e nome:Ana.' }],
    });
  });

  describe('errors', () => {
    it('refuses content before the first problem title', () => {
      const error = failure('Texto solto.\n\n# Um\n');
      expect([error.file, error.line, error.column]).toEqual([FILE, 1, 1]);
      expect(error.reason).toMatch(/before the first problem title/);
    });

    it('refuses a section before the first problem title', () => {
      const error = failure('## Entrada\n\n# Um\n');
      expect(error.reason).toMatch(/before the first problem title/);
    });

    it('refuses a heading deeper than level 3, naming its line', () => {
      const error = failure('# Um\n\ntexto\n\n#### Fundo\n');
      expect([error.line, error.column]).toEqual([5, 1]);
      expect(error.reason).toMatch(/level 4/);
    });

    it('refuses a code block in another language', () => {
      const error = failure('# Um\n\n```java\nx\n```\n');
      expect(error.line).toBe(3);
      expect(error.reason).toMatch(/python or text/);
    });

    it('refuses a code block with no language', () => {
      const error = failure('# Um\n\n```\nx\n```\n');
      expect(error.reason).toMatch(/python or text/);
    });

    it('refuses a quote', () => {
      const error = failure('# Um\n\n> citação\n');
      expect(error.line).toBe(3);
      expect(error.reason).toMatch(/blockquote/);
    });

    it('refuses an image', () => {
      const error = failure('# Um\n\n![a](b.png)\n');
      expect(error.reason).toMatch(/image/);
    });

    it('refuses a link', () => {
      const error = failure('# Um\n\nVeja [aqui](http://x).\n');
      expect([error.line, error.column]).toEqual([3, 6]);
      expect(error.reason).toMatch(/link/);
    });

    it('refuses a list inside a list', () => {
      const error = failure('# Um\n\n- a\n  - b\n');
      expect(error.line).toBe(4);
      expect(error.reason).toMatch(/inside a list/);
    });

    it('refuses a list item with more than one paragraph', () => {
      const error = failure('# Um\n\n- a\n\n  b\n');
      expect(error.reason).toMatch(/one paragraph/);
    });

    it('refuses a horizontal line', () => {
      const error = failure('# Um\n\n---\n');
      expect(error.reason).toMatch(/thematicBreak/);
    });
  });
});
