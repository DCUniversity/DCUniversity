// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { CHECK_LIST, parseCheck } from '../../../src/compiler/exercises/exerciseChecks';

describe('parseCheck', () => {
  it('reads "usa X" for a statement, a call, a method, an f-string and a slice', () => {
    expect(parseCheck('usa `for`')).toEqual({ text: 'usa `for`', kind: 'uses', target: 'for' });
    expect(parseCheck('usa `range()`')).toMatchObject({ kind: 'uses', target: 'range()' });
    expect(parseCheck('usa `.append()`')).toMatchObject({ kind: 'uses', target: '.append()' });
    expect(parseCheck('usa `f-string`')).toMatchObject({ kind: 'uses', target: 'f-string' });
    expect(parseCheck('usa `fatia`')).toMatchObject({ kind: 'uses', target: 'fatia' });
    expect(parseCheck('usa `while True`')).toMatchObject({ kind: 'uses', target: 'while True' });
    expect(parseCheck('usa `and`')).toMatchObject({ kind: 'uses', target: 'and' });
    expect(parseCheck('usa `or`')).toMatchObject({ kind: 'uses', target: 'or' });
  });

  it('reads "não usa X"', () => {
    expect(parseCheck('não usa `max()`')).toEqual({ text: 'não usa `max()`', kind: 'avoids', target: 'max()' });
  });

  it('reads "usa X exatamente N vez(es)"', () => {
    expect(parseCheck('usa `print()` exatamente 1 vez')).toMatchObject({ kind: 'count', target: 'print()', count: 1 });
    expect(parseCheck('usa `for` exatamente 2 vezes')).toMatchObject({ kind: 'count', target: 'for', count: 2 });
  });

  it('reads the fixed checks', () => {
    expect(parseCheck('print com vários valores')).toMatchObject({ kind: 'printValues' });
    expect(parseCheck('tem comentário')).toMatchObject({ kind: 'comments', count: 1 });
    expect(parseCheck('tem 2 comentários')).toMatchObject({ kind: 'comments', count: 2 });
    expect(parseCheck('tem linha em branco')).toMatchObject({ kind: 'blankLine' });
    expect(parseCheck('usa `range()` com 3 valores')).toMatchObject({ kind: 'range3' });
  });

  it('reads "define a função" with its parameters', () => {
    expect(parseCheck('define a função `saudar(nome)`')).toMatchObject({ kind: 'defines', name: 'saudar', params: ['nome'] });
    expect(parseCheck('define a função `boas_vindas()`')).toMatchObject({ name: 'boas_vindas', params: [] });
    expect(parseCheck('define a função `moldura(texto, simbolo)`')).toMatchObject({ params: ['texto', 'simbolo'] });
  });

  it('refuses a check that is not in the list, and a target it does not know', () => {
    expect(parseCheck('usa bem o código')).toBeUndefined();
    expect(parseCheck('usa `lambda`')).toBeUndefined();
    expect(parseCheck('usa `range`')).toBeUndefined(); // a call needs its parentheses
  });

  it('describes the allowed checks for the error message', () => {
    expect(CHECK_LIST).toMatch(/usa X/);
    expect(CHECK_LIST).toMatch(/define a função/);
  });
});
