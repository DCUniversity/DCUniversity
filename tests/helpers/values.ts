import type { PyValue } from '../../src/types/slide';
import { PyValueError } from '../../src/compiler/python/readValue';

type ScalarKind = 'int' | 'float' | 'complex' | 'str' | 'bytes' | 'bool' | 'none';

// The expected value of a scalar. By default its normal form is its source.
export const scalar = (kind: ScalarKind, source: string, value = source): PyValue => ({
  kind,
  source,
  value,
});
export const int = (source: string, value = source) => scalar('int', source, value);
export const text = (source: string, value: string) => scalar('str', source, value);
export const items = (kind: 'tuple' | 'list' | 'set', source: string, list: PyValue[]): PyValue => ({
  kind,
  source,
  items: list,
});

// Runs the function and returns the PyValueError it throws.
export function valueErrorFrom(run: () => unknown): PyValueError {
  try {
    run();
  } catch (error) {
    if (error instanceof PyValueError) return error;
    throw error;
  }
  throw new Error('The function was expected to throw a PyValueError');
}
