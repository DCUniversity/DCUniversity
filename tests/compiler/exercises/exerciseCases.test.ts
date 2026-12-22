// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { ContentError } from '../../../src/compiler/errors/ContentError';
import { problemCases } from '../../../src/compiler/exercises/exerciseCases';
import { readExercises } from '../../../src/compiler/exercises/readExercises';

const FILE = 'python/basic/x/exercises/deck.md';
const problemOf = (markdown: string) => readExercises(markdown, FILE).problems[0];

const example = (heading: string, input: string, output: string) =>
  `### ${heading}\n\n${input}\n\n**Saída:**\n\n\`\`\`text\n${output}\n\`\`\`\n\n`;

describe('problemCases', () => {
  it('reads an example with one line of input written inline', () => {
    const problem = problemOf(`# Um\n\n## Exemplos\n\n${example('Exemplo 1', '**Entrada:** Bia', 'Nome: Bia\n9')}`);
    expect(problemCases(problem, FILE)).toEqual([{ name: 'Exemplo 1', input: 'Bia\n', output: 'Nome: Bia\n9\n' }]);
  });

  it('reads "nenhuma" as no input', () => {
    const problem = problemOf(`# Um\n\n## Exemplos\n\n${example('Exemplo 1', '**Entrada:** nenhuma', 'Oi')}`);
    expect(problemCases(problem, FILE)[0].input).toBe('');
  });

  it('reads several lines of input from a text block', () => {
    const problem = problemOf(
      `# Um\n\n## Exemplos\n\n${example('Exemplo 1', '**Entrada:**\n\n```text\nAna\nBia\n```', 'Olá, Ana\nOlá, Bia')}`,
    );
    expect(problemCases(problem, FILE)[0]).toEqual({
      name: 'Exemplo 1',
      input: 'Ana\nBia\n',
      output: 'Olá, Ana\nOlá, Bia\n',
    });
  });

  it('gives the examples, then the extra tests, in order', () => {
    const problem = problemOf(
      `# Um\n\n## Exemplos\n\n${example('Exemplo 1', '**Entrada:** 1', 'um')}${example('Exemplo 2', '**Entrada:** 2', 'dois')}` +
        `## Começo\n\nLeia.\n\n## Testes\n\n${example('Teste 1', '**Entrada:** 0', 'zero')}`,
    );
    expect(problemCases(problem, FILE).map((c) => c.name)).toEqual(['Exemplo 1', 'Exemplo 2', 'Teste 1']);
  });

  it('ignores the text written after the output of an example', () => {
    const problem = problemOf(
      `# Um\n\n## Exemplos\n\n${example('Exemplo 1', '**Entrada:** nenhuma', '5 6')}Escreva em um comentário por quê.\n`,
    );
    expect(problemCases(problem, FILE)).toHaveLength(1);
  });

  it('fails, naming the problem and the case, when an example has no output', () => {
    const problem = problemOf('# Um\n\n## Exemplos\n\n### Exemplo 1\n\n**Entrada:** 1\n');
    const error = (() => {
      try {
        problemCases(problem, FILE);
      } catch (e) {
        return e;
      }
    })() as ContentError;
    expect(error).toBeInstanceOf(ContentError);
    expect(error.file).toBe(FILE);
    expect(error.reason).toMatch(/"Um"/);
    expect(error.reason).toMatch(/Exemplo 1/);
    expect(error.reason).toMatch(/Saída/);
  });

  it('fails when a case has no input line', () => {
    const problem = problemOf('# Um\n\n## Exemplos\n\n### Exemplo 1\n\n**Saída:**\n\n```text\nx\n```\n');
    expect(() => problemCases(problem, FILE)).toThrow(/Entrada/);
  });

  it('fails when the inline input is followed by a block too', () => {
    const problem = problemOf(
      `# Um\n\n## Exemplos\n\n${example('Exemplo 1', '**Entrada:** 1\n\n```text\n2\n```', 'x')}`,
    );
    expect(() => problemCases(problem, FILE)).toThrow(/Entrada/);
  });

  it('gives no cases for a problem with no examples', () => {
    expect(problemCases(problemOf('# Um\n\nTexto.\n'), FILE)).toEqual([]);
  });
});
