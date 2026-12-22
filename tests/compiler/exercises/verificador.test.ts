// @vitest-environment node
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import type { ExerciseCase } from '../../../src/types/exercise';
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
function run(cases: ExerciseCase[], code: string, env: Record<string, string> = {}): { out: string; status: number | null } {
  const folder = mkdtempSync(join(tmpdir(), 'dcu-verificador-'));
  made.push(folder);
  writeFileSync(join(folder, 'verificador.py'), verificadorPy({ '01_teste.py': cases }));
  writeFileSync(
    join(folder, '01_teste.py'),
    `# Teste\n\nfrom verificador import testar\ntestar(__file__)\n\n# ---------- Escreva seu código abaixo ----------\n${code}\n`,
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
    expect(out).toContain('1 de 1 casos certos');
    expect(status).toBe(0);
  });

  it('says a case is wrong, with the input, the expected text and what was printed', () => {
    const { out } = run(one('2\n3\n', '5\n'), 'a = int(input())\nb = int(input())\nprint(a * b)');
    expect(out).toContain('Exemplo 1: errado');
    expect(out).toContain('Entrada:');
    expect(out).toContain('Esperado:');
    expect(out).toContain('Seu programa mostrou:');
    expect(out).toContain('6');
    expect(out).toContain('0 de 1 casos certos');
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
    expect(out).toContain('2 de 2 casos certos');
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
