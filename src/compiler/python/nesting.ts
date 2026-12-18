import type { PyValue } from '../../types/slide';

// How many levels of containers a value has: 0 for a plain value, 1 for a list, tuple, set or
// dictionary of plain values, 2 for a list of lists, and so on. The keys of a dictionary do not
// count (they are drawn as plain text); its values do.
export function levels(value: PyValue): number {
  if ('items' in value) return 1 + Math.max(0, ...value.items.map(levels));
  if ('entries' in value) return 1 + Math.max(0, ...value.entries.map((entry) => levels(entry.value)));
  return 0;
}

// True when the value is, or holds anywhere inside it, a dictionary.
export function hasDictionary(value: PyValue): boolean {
  if (value.kind === 'dict') return true;
  if ('items' in value) return value.items.some(hasDictionary);
  return false;
}
