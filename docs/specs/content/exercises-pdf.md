# Exercises PDF (Status: draft)

How the "Baixar exercícios" button of a deck's end screen gets its file. What the exercise documents contain is in course-design.md; where the Markdown files live is in content-structure.md. This spec is only about turning a document into a PDF and delivering it.

## Decided
- **Method: made at build time with Playwright** (decided by the user, after comparing four options: Playwright at build time, pdfmake in the browser, @react-pdf/renderer in the browser, and a print stylesheet with the browser's "Save as PDF").
  - A build script reads each exercise Markdown file with remark (already in the project), makes HTML styled with CSS in the style of the sample document (see course-design.md), and saves it as a PDF with Playwright's `page.pdf()`.
  - One PDF per deck. The button on the end screen becomes a plain download link to that file.
  - No new dependency: Playwright is already a devDependency (used by the end-to-end tests).
  - Reasons given in the comparison (my reading of the documented behavior, not measured): the look is plain HTML and CSS, the footer text and page numbers are page.pdf options (`displayHeaderFooter`, `footerTemplate`), text stays selectable, the student downloads no library or fonts, static files are easy to cache for the later offline phase, and formulas could be added later in HTML for the Math module.
  - Accepted costs: the build needs Chromium installed on the machine that builds the site, the PDFs are build output (never edited or committed by hand), and a change to an exercise needs a rebuild, as with decks.

## Not decided yet (to be discussed one at a time)
1. Where the generated PDFs are served from (path and file names) and how the end screen finds the file of its deck.
2. When the script runs: inside `npm run build`, as a separate command, or both; and what `npm run dev` shows when no PDF exists yet.
3. The look, point by point: page size and margins, fonts (Fira Sans for headings and Open Sans for the body are what the sample looks like; Fira Sans is not installed yet), the teal and navy colors (estimated by eye from the sample), how code blocks, tables, the numbered requirements and the check lists look, where page breaks go, and the footer text.
4. How a project (mini, guided or final) is marked inside the same PDF.
5. What happens to a deck whose exercise document is missing (the tests already forbid it) or to a Markdown feature the script does not support (it must fail with the file and line, like the deck parser).
6. Tests for the new code (parser from document to a structure, HTML rendering, the PDF step) and how they run without Chromium.
