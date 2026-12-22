import { readFileSync } from 'node:fs';
import type { FileTests } from './exerciseFiles.ts';

// The verificador.py of a deck's download (docs/specs/content/exercises-pdf.md): the template next
// to this file, with the cases and code checks of every exercise file put in place of the empty
// CASOS.
const PLACEHOLDER = 'CASOS = json.loads("{}")';

export function verificadorTemplate(): string {
  return readFileSync(new URL('./verificador.py', import.meta.url), 'utf8');
}

export function verificadorPy(tests: Record<string, FileTests>): string {
  const template = verificadorTemplate();
  if (!template.includes(PLACEHOLDER)) throw new Error(`verificador.py has no line ${PLACEHOLDER}.`);
  // A JSON text inside a JSON string is also a valid Python string literal.
  return template.replace(PLACEHOLDER, () => `CASOS = json.loads(${JSON.stringify(JSON.stringify(tests))})`);
}
