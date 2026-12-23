import { describe, expect, it } from 'vitest';
import { exerciseDownloadName, exercisePdfName, exerciseZipPath } from '../../src/types/exerciseFile';

describe('exerciseZipPath', () => {
  it('mirrors the content path of the deck, under exercises/', () => {
    expect(exerciseZipPath({ subject: 'python', level: 'basic', group: 'repetition', deck: 'while-and-counter' })).toBe(
      'exercises/python/basic/repetition/while-and-counter.zip',
    );
  });

  it('is the same for the light theme, and ends with .escuro.zip for the dark theme', () => {
    const deck = { subject: 'python', level: 'basic', group: 'repetition', deck: 'while-and-counter' };
    expect(exerciseZipPath(deck, 'light')).toBe('exercises/python/basic/repetition/while-and-counter.zip');
    expect(exerciseZipPath(deck, 'dark')).toBe('exercises/python/basic/repetition/while-and-counter.escuro.zip');
  });
});

describe('exerciseDownloadName', () => {
  it('uses the deck title in lower case, with hyphens, and ends with -exercicios.zip', () => {
    expect(exerciseDownloadName('while e contador')).toBe('while-e-contador-exercicios.zip');
  });

  it('drops accents', () => {
    expect(exerciseDownloadName('Acumulador e padrões')).toBe('acumulador-e-padroes-exercicios.zip');
    expect(exerciseDownloadName('Saída')).toBe('saida-exercicios.zip');
  });

  it('turns any run of other characters into one hyphen and trims the ends', () => {
    expect(exerciseDownloadName('  if, else e elif!  ')).toBe('if-else-e-elif-exercicios.zip');
    expect(exerciseDownloadName('f-strings')).toBe('f-strings-exercicios.zip');
    expect(exerciseDownloadName('and, or e not')).toBe('and-or-e-not-exercicios.zip');
  });

  it('keeps numbers', () => {
    expect(exerciseDownloadName('Parte 2')).toBe('parte-2-exercicios.zip');
  });

  it('falls back to exercicios.zip when no letter or number is left', () => {
    expect(exerciseDownloadName('???')).toBe('exercicios.zip');
  });
});

describe('exercisePdfName', () => {
  it('names the PDF inside the zip the same way, ending with .pdf', () => {
    expect(exercisePdfName('while e contador')).toBe('while-e-contador-exercicios.pdf');
    expect(exercisePdfName('???')).toBe('exercicios.pdf');
  });
});
