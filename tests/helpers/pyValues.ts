import type { PyValue } from '../../src/types/slide';

type Kind = PyValue['kind'];

// A list or tuple holding the given values, with the text it was written as.
export function sequence(kind: 'list' | 'tuple', source: string, items: PyValue[]): PyValue {
  return { kind, source, items };
}

// A Python value for component tests, where only its kind and its written text matter. Collections
// get no items: components draw the text as written, so the inside is not needed.
export function value(kind: Kind, source: string, normal = source): PyValue {
  if (kind === 'tuple' || kind === 'list' || kind === 'set') return { kind, source, items: [] };
  if (kind === 'dict') return { kind, source, entries: [] };
  return { kind, source, value: normal };
}
