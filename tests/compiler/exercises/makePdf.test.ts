// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { openPdfMaker, type PdfMaker } from '../../../src/compiler/exercises/makePdf';

// These tests start the real browser (Chromium, from Playwright), as docs/specs/content/exercises-pdf.md says.
let maker: PdfMaker;

beforeAll(async () => {
  maker = await openPdfMaker();
}, 60_000);

afterAll(async () => {
  await maker.close();
});

const page = (sections: number) =>
  `<!DOCTYPE html><html><head><meta charset="utf-8"><style>.p + .p{break-before:page}</style></head><body>${Array.from(
    { length: sections },
    (_, index) => `<section class="p"><h1>Problema ${index + 1}</h1><p>Texto.</p></section>`,
  ).join('')}</body></html>`;

const pagesOf = (pdf: Buffer) => (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;

describe('makePdf', () => {
  it('makes a PDF file', async () => {
    const pdf = await maker.make(page(1), 'Rodapé');
    expect(pdf.subarray(0, 5).toString('latin1')).toBe('%PDF-');
    expect(pdf.length).toBeGreaterThan(1000);
  }, 60_000);

  it('prints each break-before page rule as a new page of A4', async () => {
    const pdf = await maker.make(page(3), 'Rodapé');
    expect(pagesOf(pdf)).toBe(3);
    // A4 is 595 x 842 points (the file may write them with decimals).
    const isA4 = /\/MediaBox\s*\[\s*0\s+0\s+59[45](\.\d+)?\s+84[12](\.\d+)?\s*\]/.test(pdf.toString('latin1'));
    expect(isA4).toBe(true);
  }, 60_000);

  it('makes several PDFs with the same browser', async () => {
    const first = await maker.make(page(1), 'A');
    const second = await maker.make(page(2), 'B');
    expect(pagesOf(first)).toBe(1);
    expect(pagesOf(second)).toBe(2);
  }, 60_000);

  // The dark colors themselves are checked by eye (the PDF content is compressed); this checks that
  // the dark page options still make one A4 page per break.
  it('makes a dark PDF with the same pages', async () => {
    const dark = await maker.make(page(3), 'Rodapé', 'dark');
    expect(dark.subarray(0, 5).toString('latin1')).toBe('%PDF-');
    expect(pagesOf(dark)).toBe(3);
  }, 60_000);

  it('does not fail on a footer with characters that mean something in HTML', async () => {
    const pdf = await maker.make(page(1), 'A & B <C>');
    expect(pdf.subarray(0, 5).toString('latin1')).toBe('%PDF-');
  }, 60_000);
});
