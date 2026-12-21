import { chromium, type Browser } from '@playwright/test';

const NAVY = '#123a8c';

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[character]!);

// The footer of every page (docs/specs/content/exercises-pdf.md): the page number at the left and
// the site footer at the right, in navy. Chromium draws it in its own small page, with no web fonts.
function footerTemplate(footer: string): string {
  return `<div style="width:100%; font-size:9pt; font-family:Arial, sans-serif; color:${NAVY}; padding:0 17mm; display:flex; justify-content:space-between; -webkit-print-color-adjust:exact;">
<span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span>
<span>${escape(footer)}</span>
</div>`;
}

export interface PdfMaker {
  // Prints an HTML page as an A4 PDF, with the footer on every page.
  make(html: string, footer: string): Promise<Buffer>;
  close(): Promise<void>;
}

// Starts the browser once, to make many PDFs. Close it when done.
export async function openPdfMaker(): Promise<PdfMaker> {
  const browser: Browser = await chromium.launch();
  return {
    async make(html, footer) {
      const page = await browser.newPage();
      try {
        await page.setContent(html, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        return await page.pdf({
          format: 'A4',
          printBackground: true,
          displayHeaderFooter: true,
          headerTemplate: '<span></span>',
          footerTemplate: footerTemplate(footer),
          margin: { top: '15mm', bottom: '29mm', left: '17mm', right: '17mm' },
        });
      } finally {
        await page.close();
      }
    },
    close: () => browser.close(),
  };
}
