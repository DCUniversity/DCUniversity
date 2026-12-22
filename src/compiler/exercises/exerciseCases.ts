import type { ExerciseBlock, ExerciseCase, Problem, Run } from '../../types/exercise';
import { ContentError } from '../errors/ContentError.ts';

// The cases an exercise file tests (docs/specs/content/exercises-pdf.md): the examples of the
// "Exemplos" section, then the extra cases of the "Testes" section. Each case is a level 3 heading
// ("Exemplo 1", "Teste 1"), a paragraph "**Entrada:**" with the input inline (one line, or
// "nenhuma") or followed by a text block (several lines), then "**Saída:**" and a text block.
// Anything after the output, up to the next case, is ignored (a note to the student).
export function problemCases(problem: Problem, file: string): ExerciseCase[] {
  return [...casesIn(examplesSection(problem.blocks), problem.title, file), ...casesIn(problem.testBlocks ?? [], problem.title, file)];
}

// The blocks of the "Exemplos" section, up to the next section.
function examplesSection(blocks: ExerciseBlock[]): ExerciseBlock[] {
  const start = blocks.findIndex((b) => b.kind === 'heading' && b.level === 2 && b.text === 'Exemplos');
  if (start < 0) return [];
  const rest = blocks.slice(start + 1);
  const end = rest.findIndex((b) => b.kind === 'heading' && b.level === 2);
  return end < 0 ? rest : rest.slice(0, end);
}

// The text of a paragraph that starts with a bold label ("Entrada:"), without the label, or
// undefined when the paragraph does not start with it.
function afterLabel(block: ExerciseBlock | undefined, label: string): string | undefined {
  if (block?.kind !== 'paragraph') return undefined;
  const [first, ...rest] = block.runs;
  if (first === undefined || first.bold !== true || first.text.trim() !== label) return undefined;
  return rest.map((run: Run) => run.text).join('').trim();
}

const withBreak = (text: string) => (text === '' ? '' : `${text.replace(/\n+$/, '')}\n`);

function casesIn(blocks: ExerciseBlock[], title: string, file: string): ExerciseCase[] {
  const cases: ExerciseCase[] = [];
  let index = 0;
  while (index < blocks.length) {
    const heading = blocks[index];
    if (heading.kind !== 'heading' || heading.level !== 3) {
      index++;
      continue;
    }
    const name = heading.text;
    const fail = (reason: string) => new ContentError(file, `Problem "${title}", ${name}: ${reason}`);
    let at = index + 1;

    const inline = afterLabel(blocks[at], 'Entrada:');
    if (inline === undefined) throw fail('it must start with a "**Entrada:**" paragraph.');
    at++;
    let input: string;
    if (inline === '') {
      const block = blocks[at];
      if (block?.kind !== 'code' || block.language !== 'text') {
        throw fail('"**Entrada:**" with nothing after it must be followed by a text block with the input lines.');
      }
      input = withBreak(block.text);
      at++;
    } else {
      const block = blocks[at];
      if (block?.kind === 'code') throw fail('"**Entrada:**" has its input inline and a block too. Use one of them.');
      input = inline === 'nenhuma' ? '' : withBreak(inline);
    }

    if (afterLabel(blocks[at], 'Saída:') !== '') throw fail('the input must be followed by a "**Saída:**" paragraph.');
    at++;
    const output = blocks[at];
    if (output?.kind !== 'code' || output.language !== 'text') throw fail('"**Saída:**" must be followed by a text block.');
    cases.push({ name, input, output: withBreak(output.text) });

    index = at + 1;
  }
  return cases;
}
