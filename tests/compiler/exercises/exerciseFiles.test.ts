// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  exerciseFiles,
  fileSlug,
  isProject,
  questionComment,
} from '../../../src/compiler/exercises/exerciseFiles';
import { readExercises } from '../../../src/compiler/exercises/readExercises';

const FILE = 'python/basic/x/exercises/deck.md';

const exercise = (title: string, start = 'Leia e mostre.') =>
  [
    `# ${title}`,
    '',
    'Escreva um programa que leia um número.',
    '',
    '## Exemplos',
    '',
    '### Exemplo 1',
    '',
    '**Entrada:** 1',
    '',
    '**Saída:**',
    '',
    '```text',
    'um',
    '```',
    '',
    ...(start === '' ? [] : ['## Começo', '', start, '']),
  ].join('\n');

describe('fileSlug', () => {
  it('writes a title in lower case, without accents, with underscores', () => {
    expect(fileSlug('Saudação personalizada')).toBe('saudacao_personalizada');
  });

  it('drops punctuation at the ends and joins the rest with one underscore', () => {
    expect(fileSlug('Qual é o erro?')).toBe('qual_e_o_erro');
    expect(fileSlug('  Média, máxima & mínima!  ')).toBe('media_maxima_minima');
  });
});

describe('isProject', () => {
  it('knows the three kinds of project by their title', () => {
    expect(isProject('Mini-projeto: Agenda')).toBe(true);
    expect(isProject('Projeto guiado: Caixa eletrônico, parte 6')).toBe(true);
    expect(isProject('Projeto final: Loja')).toBe(true);
    expect(isProject('Projeto de lei')).toBe(false);
    expect(isProject('Soma')).toBe(false);
  });
});

describe('questionComment', () => {
  it('repeats the question as Python comments: title, text, sections and examples', () => {
    const problem = readExercises(exercise('Número por extenso'), FILE).problems[0];
    expect(questionComment(problem)).toBe(
      [
        '# Número por extenso',
        '#',
        '# Escreva um programa que leia um número.',
        '#',
        '# Exemplos',
        '#',
        '# Exemplo 1',
        '#',
        '# Entrada: 1',
        '#',
        '# Saída:',
        '#',
        '#     um',
      ].join('\n'),
    );
  });

  it('breaks a long paragraph into lines of at most 79 characters', () => {
    const long = 'palavra '.repeat(30).trim();
    const problem = readExercises(`# T\n\n${long}\n`, FILE).problems[0];
    const lines = questionComment(problem).split('\n');
    expect(lines.length).toBeGreaterThan(3);
    for (const line of lines) expect(line.length).toBeLessThanOrEqual(79);
  });

  it('keeps inline code marks and the items of a list', () => {
    const problem = readExercises('# T\n\nUse `len`.\n\n1. um\n2. dois\n', FILE).problems[0];
    expect(questionComment(problem)).toContain('# Use `len`.');
    expect(questionComment(problem)).toContain('# 1. um\n# 2. dois');
  });
});

describe('exerciseFiles', () => {
  it('makes one file per exercise with a Começo, numbered in order, with a descriptive name', () => {
    const doc = readExercises(`${exercise('Soma')}\n${exercise('Qual é o erro?')}`, FILE);
    expect(exerciseFiles(doc, FILE).files.map((f) => f.name)).toEqual(['01_soma.py', '02_qual_e_o_erro.py']);
  });

  it('skips projects and exercises with no Começo, with no gap in the numbers', () => {
    const doc = readExercises(
      `${exercise('Prever', '')}\n${exercise('Soma')}\n${exercise('Mini-projeto: Agenda')}\n${exercise('Dobro')}`,
      FILE,
    );
    expect(exerciseFiles(doc, FILE).files.map((f) => f.name)).toEqual(['01_soma.py', '02_dobro.py']);
  });

  it('writes the question, the two test lines, the marked line and the comment start', () => {
    const doc = readExercises(exercise('Soma', 'Leia dois números e mostre a soma.'), FILE);
    const content = exerciseFiles(doc, FILE).files[0].content;
    expect(content).toBe(
      `${questionComment(doc.problems[0])}\n\n` +
        'from verificador import testar\n' +
        'testar(__file__)  # testa o seu programa com os exemplos e com outros casos\n\n' +
        '# ---------- Escreva seu código abaixo ----------\n' +
        '# Leia dois números e mostre a soma.\n',
    );
  });

  it('writes a code start as code, under the marked line', () => {
    const doc = readExercises(exercise('Conserte', '```python\nprint("oi"\n```'), FILE);
    expect(exerciseFiles(doc, FILE).files[0].content).toMatch(/abaixo -+\nprint\("oi"\n$/);
  });

  it('gives the cases and the checks of each file, by file name', () => {
    const doc = readExercises(`${exercise('Soma')}\n## Verificações\n\n- usa \`for\`\n`, FILE);
    expect(exerciseFiles(doc, FILE).tests).toEqual({
      '01_soma.py': {
        cases: [{ name: 'Exemplo 1', input: '1\n', output: 'um\n' }],
        checks: [{ text: 'usa `for`', kind: 'uses', target: 'for' }],
      },
    });
  });
});
