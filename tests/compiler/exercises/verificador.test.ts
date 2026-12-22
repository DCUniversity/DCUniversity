// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import type { ExerciseCase, ExerciseCheck } from '../../../src/types/exercise';
import { parseCheck } from '../../../src/compiler/exercises/exerciseChecks';
import { verificadorPy } from '../../../src/compiler/exercises/verificador';

// These tests run the real verificador.py with Python (docs/specs/content/exercises-pdf.md), as the
// student would. PYTHON names the command when "python" is not the right one.
const PYTHON = process.env.PYTHON ?? 'python';
const made: string[] = [];

afterEach(() => {
  for (const folder of made.splice(0)) rmSync(folder, { recursive: true, force: true });
});

// Writes verificador.py and one exercise file with the student's code, runs the exercise file and
// returns what it printed.
function run(
  cases: ExerciseCase[],
  code: string,
  env: Record<string, string> = {},
  checks: ExerciseCheck[] = [],
): { out: string; status: number | null } {
  const folder = mkdtempSync(join(tmpdir(), 'dcu-verificador-'));
  made.push(folder);
  writeFileSync(join(folder, 'verificador.py'), verificadorPy({ '01_teste.py': { cases, checks } }));
  writeFileSync(
    join(folder, '01_teste.py'),
    `# Teste: use print, for e if\n\nfrom verificador import testar\ntestar(__file__)\n\n# ---------- Escreva seu código abaixo ----------\n${code}\n`,
  );
  const result = spawnSync(PYTHON, ['01_teste.py'], {
    cwd: folder,
    encoding: 'utf8',
    env: { ...process.env, PYTHONIOENCODING: 'utf-8', ...env },
    timeout: 60_000,
  });
  return { out: `${result.stdout}${result.stderr}`, status: result.status };
}

const one = (input: string, output: string): ExerciseCase[] => [{ name: 'Exemplo 1', input, output }];

describe('verificador.py', () => {
  it('says a case is right when the program prints the expected text', () => {
    const { out, status } = run(one('2\n3\n', '5\n'), 'a = int(input())\nb = int(input())\nprint(a + b)');
    expect(out).toContain('Exemplo 1: certo');
    expect(out).toContain('1 de 1 verificações certas');
    expect(status).toBe(0);
  });

  it('says a case is wrong, with the input, the expected text and what was printed', () => {
    const { out } = run(one('2\n3\n', '5\n'), 'a = int(input())\nb = int(input())\nprint(a * b)');
    expect(out).toContain('Exemplo 1: errado');
    expect(out).toContain('Entrada:');
    expect(out).toContain('Esperado:');
    expect(out).toContain('Seu programa mostrou:');
    expect(out).toContain('6');
    expect(out).toContain('0 de 1 verificações certas');
  });

  it('shows the typed value after a prompt, as the terminal does', () => {
    const { out } = run(one('Bia\n', 'Nome: Bia\nOlá, Bia\n'), 'nome = input("Nome: ")\nprint("Olá, " + nome)');
    expect(out).toContain('Exemplo 1: certo');
  });

  it('shows nothing for a value read with no prompt', () => {
    const { out } = run(one('Ana\n', 'Olá, Ana\n'), 'print("Olá, " + input())');
    expect(out).toContain('Exemplo 1: certo');
  });

  it('ignores spaces at the end of lines and a missing last line break', () => {
    const { out } = run(one('', 'a\nb\n'), 'print("a  ")\nprint("b", end="")');
    expect(out).toContain('Exemplo 1: certo');
  });

  it('runs every case and counts them', () => {
    const cases = [
      { name: 'Exemplo 1', input: '1\n', output: 'ímpar\n' },
      { name: 'Teste 1', input: '0\n', output: 'par\n' },
    ];
    const { out } = run(cases, 'n = int(input())\nprint("par" if n % 2 == 0 else "ímpar")');
    expect(out).toContain('Exemplo 1: certo');
    expect(out).toContain('Teste 1: certo');
    expect(out).toContain('2 de 2 verificações certas');
  });

  it('shows the error of a program that stops with an error', () => {
    const { out } = run(one('', 'x\n'), 'print(nome)');
    expect(out).toContain('Exemplo 1: o programa parou com um erro');
    expect(out).toContain('NameError');
  });

  it('explains a program that reads more lines than the case has', () => {
    const { out } = run(one('1\n', '1\n'), 'a = input()\nb = input()\nprint(a)');
    expect(out).toContain('leu mais linhas');
  });

  it('stops a program that runs for too long', () => {
    const { out } = run(one('', 'x\n'), 'while True:\n    pass', { DCU_TEMPO_LIMITE: '1' });
    expect(out).toContain('Exemplo 1: demorou demais');
  });

  it('says so when the file has no cases', () => {
    const folder = mkdtempSync(join(tmpdir(), 'dcu-verificador-'));
    made.push(folder);
    writeFileSync(join(folder, 'verificador.py'), verificadorPy({}));
    writeFileSync(join(folder, 'outro.py'), 'from verificador import testar\ntestar(__file__)\n');
    const result = spawnSync(PYTHON, ['outro.py'], { cwd: folder, encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } });
    expect(`${result.stdout}${result.stderr}`).toContain('Não há testes para outro.py');
  });

  it('keeps accents and quotes of the cases intact', () => {
    const { out } = run(one('', 'Ação "x" \\ fim\n'), 'print(\'Ação "x" \\\\ fim\')');
    expect(out).toContain('Exemplo 1: certo');
  });
});

// The code checks (docs/specs/content/exercises-pdf.md, Code checks). Each runs on a program that
// passes and on one that fails. The question above the marked line says "use print, for e if": it
// must not count.
describe('verificador.py code checks', () => {
  const check = (text: string, code: string, output = '') => {
    const parsed = parseCheck(text);
    if (parsed === undefined) throw new Error(`Not a check: ${text}`);
    return run(one('', output), code, {}, [parsed]).out;
  };
  const passes = (text: string, code: string, output = '') =>
    expect(check(text, code, output)).toContain(`Código: ${text}: certo`);
  const fails = (text: string, code: string, output = '') =>
    expect(check(text, code, output)).toContain(`Código: ${text}: errado`);

  it('counts the checks in the final count', () => {
    const out = check('usa `print()`', 'print("x")', 'x\n');
    expect(out).toContain('2 de 2 verificações certas');
  });

  it('usa a statement, read from the student part only', () => {
    passes('usa `for`', 'for i in range(1):\n    pass');
    fails('usa `for`', 'i = 0');
    fails('usa `if`', 'x = 1');
  });

  it('usa while True, and break and continue', () => {
    passes('usa `while True`', 'while True:\n    break');
    fails('usa `while True`', 'n = 0\nwhile n < 1:\n    n += 1');
    passes('usa `continue`', 'for i in range(2):\n    continue');
  });

  it('usa elif and else', () => {
    passes('usa `elif`', 'x = 1\nif x > 1:\n    pass\nelif x == 1:\n    pass');
    fails('usa `elif`', 'x = 1\nif x > 1:\n    pass\nelse:\n    pass');
    passes('usa `else`', 'x = 1\nif x > 1:\n    pass\nelse:\n    pass');
  });

  it('usa in and not', () => {
    passes('usa `in`', 'print("a" in "abc")', 'True\n');
    fails('usa `in`', 'for c in "ab":\n    pass');
    passes('usa `not`', 'print(not False)', 'True\n');
  });

  it('usa and and or', () => {
    passes('usa `or`', 'print(1 > 2 or 2 > 1)', 'True\n');
    fails('usa `or`', 'print(1 > 2 and 2 > 1)', 'False\n');
    passes('usa `and`', 'print(1 > 2 and 2 > 1)', 'False\n');
  });

  it('usa a call and a method', () => {
    passes('usa `range()`', 'for i in range(1):\n    pass');
    fails('usa `range()`', 'for i in [0]:\n    pass');
    passes('usa `.append()`', 'a = []\na.append(1)');
    fails('usa `.append()`', 'a = [1]');
  });

  it('usa f-string and fatia', () => {
    passes('usa `f-string`', 'n = 1\nprint(f"{n}")', '1\n');
    fails('usa `f-string`', 'print("1")', '1\n');
    passes('usa `fatia`', 'print("abc"[0:2])', 'ab\n');
    fails('usa `fatia`', 'print("abc"[0])', 'a\n');
  });

  it('não usa', () => {
    passes('não usa `max()`', 'a = 1');
    fails('não usa `max()`', 'a = max(1, 2)');
  });

  it('usa exatamente N vezes, and says how many it found', () => {
    passes('usa `print()` exatamente 1 vez', 'print("a", "b")', 'a b\n');
    const out = check('usa `print()` exatamente 1 vez', 'print("a")\nprint("b")', 'a\nb\n');
    expect(out).toContain('Código: usa `print()` exatamente 1 vez: errado');
    expect(out).toContain('2 vezes');
  });

  it('print com vários valores', () => {
    passes('print com vários valores', 'print("a", 1)', 'a 1\n');
    fails('print com vários valores', 'print("a 1")', 'a 1\n');
  });

  it('tem comentário, not counting the question above the marked line', () => {
    passes('tem comentário', '# mostra\nprint("a")', 'a\n');
    fails('tem comentário', 'print("a")', 'a\n');
    fails('tem 2 comentários', '# um\nprint("a")', 'a\n');
  });

  it('tem linha em branco between two lines of code', () => {
    passes('tem linha em branco', 'print("a")\n\nprint("b")', 'a\nb\n');
    fails('tem linha em branco', 'print("a")\nprint("b")', 'a\nb\n');
  });

  it('define a função with exactly those parameters', () => {
    passes('define a função `saudar(nome)`', 'def saudar(nome):\n    pass');
    fails('define a função `saudar(nome)`', 'def saudar(n):\n    pass');
    fails('define a função `saudar(nome)`', 'def ola(nome):\n    pass');
    passes('define a função `boas_vindas()`', 'def boas_vindas():\n    pass');
  });

  it('usa range() com 3 valores', () => {
    passes('usa `range()` com 3 valores', 'for i in range(0, 4, 2):\n    pass');
    fails('usa `range()` com 3 valores', 'for i in range(0, 4):\n    pass');
  });

  it('leaves a program with a syntax error to Python, which names the line', () => {
    const out = check('usa `for`', 'print("a"');
    expect(out).toContain('SyntaxError');
    expect(out).not.toContain('verificações certas');
  });
});
