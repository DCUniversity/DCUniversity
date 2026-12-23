import { chromium, type Browser } from '@playwright/test';
import type { ExerciseTheme } from '../../types/exerciseFile.ts';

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

// The dark PDF (docs/specs/content/exercises-pdf.md, edge to edge): Chromium does not paint the page
// background into the margins, so the dark PDF has no side margins (the page pads its body instead)
// and its top and bottom margins are painted by the header and footer templates. Chromium puts
// padding around those templates; it is removed so the bands cover the margins exactly.
const DARK_PAGE = '#24292e';
const DARK_FOOTER = '#79b8ff';
const BANDS = '<style>#header, #footer { padding: 0 !important; margin: 0 !important; } html, body { margin: 0; padding: 0; }</style>';

function darkHeaderTemplate(): string {
  return `${BANDS}<div style="width:100%; height:15mm; background:${DARK_PAGE}; -webkit-print-color-adjust:exact;"></div>`;
}

function darkFooterTemplate(footer: string): string {
  return `${BANDS}<div style="width:100%; height:29mm; box-sizing:border-box; background:${DARK_PAGE}; font-size:9pt; font-family:Arial, sans-serif; color:${DARK_FOOTER}; padding:12mm 17mm 0; display:flex; justify-content:space-between; align-items:flex-start; -webkit-print-color-adjust:exact;">
<span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span>
<span>${escape(footer)}</span>
</div>`;
}

export interface PdfMaker {
  // Prints an HTML page as an A4 PDF, with the footer on every page. A dark page (made with
  // renderExerciseHtml's dark theme) is printed with dark margins.
  make(html: string, footer: string, theme?: ExerciseTheme): Promise<Buffer>;
  close(): Promise<void>;
}

// Starts the browser once, to make many PDFs. Close it when done.
export async function openPdfMaker(): Promise<PdfMaker> {
  const browser: Browser = await chromium.launch();
  return {
    async make(html, footer, theme = 'light') {
      const page = await browser.newPage();
      try {
        await page.setContent(html, { waitUntil: 'load' });
        await page.evaluate(() => document.fonts.ready);
        const dark = theme === 'dark';
        return await page.pdf({
          format: 'A4',
          printBackground: true,
          displayHeaderFooter: true,
          headerTemplate: dark ? darkHeaderTemplate() : '<span></span>',
          footerTemplate: dark ? darkFooterTemplate(footer) : footerTemplate(footer),
          margin: dark
            ? { top: '15mm', bottom: '29mm', left: '0', right: '0' }
            : { top: '15mm', bottom: '29mm', left: '17mm', right: '17mm' },
        });
      } finally {
        await page.close();
      }
    },
    close: () => browser.close(),
  };
}
