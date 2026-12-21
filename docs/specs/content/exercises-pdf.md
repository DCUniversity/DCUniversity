# Exercises PDF (Status: draft)

How the "Baixar exercícios" button of a deck's end screen gets its file. What the exercise documents contain is in course-design.md; where the Markdown files live is in content-structure.md. This spec is only about turning a document into a PDF and delivering it.

## Decided
- **Method: made at build time with Playwright** (decided by the user, after comparing four options: Playwright at build time, pdfmake in the browser, @react-pdf/renderer in the browser, and a print stylesheet with the browser's "Save as PDF").
  - A build script reads each exercise Markdown file with remark (already in the project), makes HTML styled with CSS in the style of the sample document (see course-design.md), and saves it as a PDF with Playwright's `page.pdf()`.
  - One PDF per deck. The button on the end screen becomes a plain download link to that file.
  - No new dependency: Playwright is already a devDependency (used by the end-to-end tests).
  - Reasons given in the comparison (my reading of the documented behavior, not measured): the look is plain HTML and CSS, the footer text and page numbers are page.pdf options (`displayHeaderFooter`, `footerTemplate`), text stays selectable, the student downloads no library or fonts, static files are easy to cache for the later offline phase, and formulas could be added later in HTML for the Math module.
  - Accepted costs: the build needs Chromium installed on the machine that builds the site, the PDFs are build output (never edited or committed by hand), and a change to an exercise needs a rebuild, as with decks.

- **Path: mirror the content path** (decided by the user, after comparing it with a flat folder named by deck id and with a shorter prefix without the level). The PDF of a deck is served at `exercises/<subject>/<level>/<group>/<deck file>.pdf`, for example `exercises/python/basic/repetition/while-and-counter.pdf`. The end screen builds the link from the subject, level, group and deck file that the page already knows, so there is no lookup table. The name the student sees when downloading is set with the `download` attribute of the link (how it is made is part of the look and naming topic, not decided).

- **When it runs: part of the build, plus its own command** (decided by the user, after comparing it with a separate command only and with a dev server that makes PDFs on request). `npm run build` makes the site and then all the PDFs into `dist/`; `npm run pdf` makes only the PDFs. In `npm run dev` no PDFs are made, so the link of the button leads to a file that does not exist until `npm run pdf` has been run. Accepted costs: the build now needs Chromium, and every build makes the PDFs of all decks (build time not measured).

- **Fonts: no new fonts, Open Sans and JetBrains Mono** (decided by the user, after comparing it with adding Fira Sans, and with adding Fira Sans and Fira Mono). Titles and section names are Open Sans (semi-bold), the body is Open Sans, and code and output are JetBrains Mono, all already installed (`@fontsource/open-sans`, `@fontsource/jetbrains-mono`) and read from `node_modules`, so the build needs no network. Known difference from the sample: its titles looked like Fira Sans (my estimate by eye), so the headings will look a little different.

- **Page breaks: one problem per page, like the sample** (decided by the user, after comparing it with a continuous flow and with exercises flowing and each project on its own page). Every problem, whether an exercise or a project, starts on a new page. A problem that is longer than a page continues on the next page, and the footer is on every page.

- **Changed on 2026-12-21 (Status: draft): the PDFs are made locally and committed to git** (decided by the user, who wants GitHub Pages to ship them; compared with a folder beside the Markdown and with keeping them in dist/). This replaces "made at build time" and "part of the build" above, and the accepted cost "build output, never committed".
  - Folder: `src/app/public/exercises/<subject>/<level>/<group>/<deck file>.pdf` (the Vite `publicDir`, so `vite build` copies them to the site and the dev server serves them). The address and the end-screen link do not change.
  - `npm run pdf` writes there by default (`--out` still changes it). `npm run build` still runs it, before `vite build` (`tsc --noEmit && npm run pdf && vite build`), so the build makes fresh PDFs and the site copy includes them. The committed PDFs mean a build that does not run it (a GitHub Pages build that only runs `vite build`) needs no Chromium. Changed after the user asked that the build also makes the PDFs.
  - The author runs `npm run pdf` after changing an exercise document and commits the PDFs with it.
  - Stale check: `npm run pdf` also writes `exercises/manifest.json` (the hash of each source document and of the footer text, by PDF path). A test in `npm test` fails when a deck has no PDF or its hash differs, naming the deck and saying to run `npm run pdf`. (PDF bytes cannot be compared, because they hold a creation date.)
  - `devPdfMiddleware` stays, now reading from `src/app/public`, so a missing PDF is still a 404 and never the page.

## Look taken from the sample (Status: draft, my reading of the sample the user approved; values estimated by eye, not measured from the file)
- A4 portrait. Margins as in the sample page replica: about 15 mm at the top, 17 mm at the sides and 29 mm at the bottom (room for the footer).
- Title of the problem: centered, teal (#006b7d), large, Open Sans semi-bold (see Fonts). Sections (Entrada, Saída, Exemplos, Requisitos, Antes de enviar, Passos): teal, left aligned, same family, a little smaller than the title.
- Body: Open Sans, about 11 pt, line height about 1.55, dark gray (#1a1a1a).
- Examples: "Exemplo N" as a small heading, then the lines "Entrada:" and "Saída:" with the label in bold and indented about 10 mm; example text in JetBrains Mono, about 10 pt, indented the same.
- Requisitos is a numbered list. Antes de enviar is a list of boxes to tick (a box character before each item).
- Footer: bottom right, navy (#123a8c), on every page. The text is a separate open point, below.

- **Footer text: the site footer from config.json** (decided by the user, after comparing it with the sample's fixed text "Desgraça Club University" and with a new pdfFooter value). The PDFs read `footer` from `src/config.json` (today "DCU Computational University"), so the name lives in one place. This differs from the sample's text on purpose.

## Details (Status: approved, my proposal for the small points, approved by the user)
- Page number: bottom left, navy, "Página N de M", made with Playwright's footer template (`pageNumber` and `totalPages`); the footer text stays at the bottom right on the same line.
- A Python block inside a problem (for example the code of a "Qual é o erro?" exercise) is colored with Shiki, the same engine the slides use, in the light theme, in a box with a light gray background; plain ```text blocks (input and output) are not colored and have no box.
- A table is drawn with thin gray lines and a bold header row.
- A project is not marked in any other way than its title ("Mini-projeto: ...", "Projeto guiado: ...", "Projeto final: ...").
- Reading the document: the Markdown is read with remark into the structure the exercise tests already assume (problem, sections, examples). A heading level, a Markdown feature or a section name that the script does not know is an error that names the file and the line, like the deck parser.
- The PDF of a deck is named for the student at download time from the deck title, in lower case without accents and with hyphens, followed by `-exercicios.pdf` (for example `while-e-contador-exercicios.pdf`).
- Files and tests (names follow file-layout.md): the code lives in `src/compiler/exercises/` (reading, HTML, PDF step), the command in `package.json` as `pdf`, and the tests in `tests/compiler/exercises/`. The reading and the HTML are tested as plain functions. The PDF step is tested with the real Playwright browser, checking that the file is a PDF and has one page per problem for a small test document. Tests that need the browser are the only ones that do.

## Built (Status: draft, written after the code)
- `npm run pdf` (and the end of `npm run build`) runs `src/compiler/exercises/cli.ts`. The option `--out <folder>` (default `src/app/public`) changes where the PDFs go, and `CONTENT_DIR` changes where the content is read from, as for the site.
- With the 25 Básico decks, `npm run pdf` made all the PDFs in about 9 seconds on the author's machine (one run, not a benchmark).
- Every real exercise document is read in `npm test` (tests/content-check/exercisesRead.test.ts), so an unsupported piece of Markdown fails the tests and not only the build.
- Not done: the PDFs have no table of contents, bookmarks or document title in the file's metadata, and the check list boxes are drawn with CSS, not as form fields.

- Fix after the first use (Status: draft): in `npm run dev`, an address under `/exercises/` is answered by a small handler of the dev server (`devPdfMiddleware`) from the PDFs that `npm run pdf` made in `src/app/public/` (was `dist/` before 2026-12-21), and with a 404 when the PDF is not there. Before this, the dev server answered such an address with the page itself (status 200), so the link saved a web page under a `.pdf` name that no viewer could open. The earlier text ("leads to a file that does not exist") was wrong about that.

## Not decided yet
- Nothing else is open in this spec.
