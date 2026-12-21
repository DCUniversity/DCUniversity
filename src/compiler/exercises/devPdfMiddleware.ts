import { existsSync, readFileSync, statSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { resolve, sep } from 'node:path';

// For the dev server (docs/specs/content/exercises-pdf.md): an address under /exercises/ is
// answered from the PDFs that `npm run pdf` made in outDir, and with a 404 when the PDF is not
// there. Without this, the dev server would answer with the page itself, and a download link
// would save a web page under a .pdf name.
export function devPdfMiddleware(outDir: string) {
  const folder = resolve(outDir, 'exercises');
  return (request: IncomingMessage, response: ServerResponse, next: () => void) => {
    const path = (request.url ?? '').split('?')[0];
    if (!path.startsWith('/exercises/')) return next();
    let file: string | undefined;
    try {
      file = resolve(outDir, decodeURIComponent(path.slice(1)));
    } catch {
      file = undefined; // a broken %-escape
    }
    const inside = file !== undefined && file.startsWith(folder + sep) && file.endsWith('.pdf');
    if (file === undefined || !inside || !existsSync(file) || !statSync(file).isFile()) {
      response.statusCode = 404;
      response.setHeader('Content-Type', 'text/plain; charset=utf-8');
      response.end('PDF not found. Run "npm run pdf" to make the exercise PDFs.');
      return;
    }
    response.statusCode = 200;
    response.setHeader('Content-Type', 'application/pdf');
    response.end(readFileSync(file));
  };
}
