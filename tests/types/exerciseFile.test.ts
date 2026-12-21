import { describe, expect, it } from 'vitest';
import { exerciseDownloadName, exercisePdfPath } from '../../src/types/exerciseFile';

describe('exercisePdfPath', () => {
  it('mirrors the content path of the deck, under exercises/', () => {
    expect(exercisePdfPath({ subject: 'python', level: 'basic', group: 'repetition', deck: 'while-and-counter' })).toBe(
      'exercises/python/basic/repetition/while-and-counter.pdf',
    );
  });
});

describe('exerciseDownloadName', () => {
  it('uses the deck title in lower case, with hyphens, and ends with -exercicios.pdf', () => {
    expect(exerciseDownloadName('while e contador')).toBe('while-e-contador-exercicios.pdf');
  });

  it('drops accents', () => {
    expect(exerciseDownloadName('Acumulador e padrões')).toBe('acumulador-e-padroes-exercicios.pdf');
    expect(exerciseDownloadName('Saída')).toBe('saida-exercicios.pdf');
  });

  it('turns any run of other characters into one hyphen and trims the ends', () => {
    expect(exerciseDownloadName('  if, else e elif!  ')).toBe('if-else-e-elif-exercicios.pdf');
    expect(exerciseDownloadName('f-strings')).toBe('f-strings-exercicios.pdf');
    expect(exerciseDownloadName('and, or e not')).toBe('and-or-e-not-exercicios.pdf');
  });

  it('keeps numbers', () => {
    expect(exerciseDownloadName('Parte 2')).toBe('parte-2-exercicios.pdf');
  });

  it('falls back to exercicios.pdf when no letter or number is left', () => {
    expect(exerciseDownloadName('???')).toBe('exercicios.pdf');
  });
});
