import type { ExerciseCheck } from '../../types/exercise';

// The closed list of code checks (docs/specs/content/exercises-pdf.md, Code checks). A check is
// written in the document as one list item, with X in backticks. verificador.py runs each kind.

// The statements and words X can be, besides a call written with its parentheses.
const WORDS = ['if', 'elif', 'else', 'while', 'for', 'break', 'continue', 'return', 'del', 'not', 'in', 'and', 'or', 'while True', 'f-string', 'fatia'];
const CALL = /^\.?[A-Za-z_][A-Za-z0-9_]*\(\)$/;

export const CHECK_LIST =
  'The checks are: "usa X", "não usa X", "usa X exatamente N vez(es)", "print com vários valores", ' +
  '"tem comentário", "tem N comentários", "tem linha em branco", "define a função `nome(parâmetros)`", ' +
  '"usa `range()` com 3 valores". X is in backticks: one of ' +
  `${WORDS.map((w) => `\`${w}\``).join(', ')}, or a call with its parentheses (\`range()\`, \`.append()\`).`;

const knownTarget = (target: string) => WORDS.includes(target) || CALL.test(target);

// Reads one check, written as in the document (inline code in backticks). Undefined when it is not
// in the list.
export function parseCheck(text: string): ExerciseCheck | undefined {
  const t = text.trim().replace(/\s+/g, ' ');
  let m: RegExpMatchArray | null;
  if (t === 'print com vários valores') return { text: t, kind: 'printValues' };
  if (t === 'tem linha em branco') return { text: t, kind: 'blankLine' };
  if (t === 'usa `range()` com 3 valores') return { text: t, kind: 'range3' };
  if (t === 'tem comentário') return { text: t, kind: 'comments', count: 1 };
  if ((m = t.match(/^tem (\d+) comentários$/))) return { text: t, kind: 'comments', count: Number(m[1]) };
  if ((m = t.match(/^define a função `([A-Za-z_][A-Za-z0-9_]*)\(([^)]*)\)`$/))) {
    const params = m[2].split(',').map((p) => p.trim()).filter((p) => p !== '');
    if (!params.every((p) => /^[A-Za-z_][A-Za-z0-9_]*$/.test(p))) return undefined;
    return { text: t, kind: 'defines', name: m[1], params };
  }
  if ((m = t.match(/^usa `([^`]+)` exatamente (\d+) (vez|vezes)$/)) && knownTarget(m[1])) {
    return { text: t, kind: 'count', target: m[1], count: Number(m[2]) };
  }
  if ((m = t.match(/^não usa `([^`]+)`$/)) && knownTarget(m[1])) return { text: t, kind: 'avoids', target: m[1] };
  if ((m = t.match(/^usa `([^`]+)`$/)) && knownTarget(m[1])) return { text: t, kind: 'uses', target: m[1] };
  return undefined;
}
