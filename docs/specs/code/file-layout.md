# File layout
Status: approved

## Root
Only project files and the configuration files tools require: LICENSE, README.md, CLAUDE.md, package.json, tsconfig.json, vite.config.ts, and index.html (kept in the root as Vite's default).
dist/ is the build output. It is generated, ignored by git, and never edited.

## src
```
src/
  config.json          site configuration (see ../site/configuration.md)
  types/               slide data types, shared by compiler and app
  compiler/            the Markdown reader, run at build time as a Vite plugin
                       (Node only): reads /content, turns decks and indexes
                       into slide data, runs all content checks. Five folders
                       (Status: draft, chosen by the user; tests/compiler mirrors them):
      errors/          the error types (ContentError, DeckError, PyValueError) and deckProblem
      content/         what is read from /content and given to the site: the loading, the
                       index and folder checks, finding images, the Vite plugin and its module
      deck/            a deck's Markdown turned into slides: the parser, the readers of each
                       block, and the code colors
      python/          Python values and the animation blocks: the value reader, marks,
                       nesting, step lines, and the animations that use them
      exercises/       the exercise documents (Status: draft, see ../content/exercises-pdf.md):
                       the reader, the HTML page, the PDF step, and the command `npm run pdf`
  app/                 the website, in the browser
    main.tsx
    public/            files copied as-is; Vite publicDir. Holds the exercise PDFs and their
                       manifest.json (exercises/...), made by `npm run pdf` and committed
    pages/             homepage, deck page, dev error screen
    components/
      home/            homepage pieces: top bar, settings menu, left panel, path of decks (Status: draft)
      layouts/         cover, section title, normal slide
      blocks/          cards, callout, table, code block, big text...
      animations/      the animation catalog
    navigation/        where the student is in a deck (slide and step), moving forward and back (Status: draft)
    progress/          saved progress
    home/              homepage logic: percentages, the deck to do next, the last view (Status: draft)
    settings/          the saved student name and debug mode (Status: draft)
    theme/             light or dark: the rule, saving it, the hook that applies it (Status: draft)
    storage.ts         the browser's localStorage, or nothing when it is blocked
    styles/            theme
```
app must never import from compiler. Steps are drawn by the components and run top to bottom by the slide layout. (Status: draft) The one thing kept apart is counting them: the deck page must know how many steps a slide has to move forward and back and to save progress, so navigation/ holds that count and the moves, as plain functions with no drawing.

## Build
The compiler runs inside Vite, in both dev mode and build. Slide data goes straight into the site; no generated folder is written. Deck images are copied to dist with the same path (content/python/basic/variables/images/caixa.svg becomes dist/content/python/basic/variables/images/caixa.svg).

## tests
A mirror of src, plus four folders:
```
tests/
  compiler/  app/  types/   mirror of src
  helpers/                  code shared by several tests, never copied
  test-decks/               sample decks for tests: valid ones, broken ones,
                            and a fake content tree with index.json and images
  content-check/            checks every real deck in /content, and the content of e2e/
  e2e/                      Playwright browser tests (from task 1.6)
    overflow/               the overflow scan of the real lessons (see overflow-check.md)
  overflow/                 Vitest tests of the overflow report code
    content/                the small content the browser tests run on (two test
                            decks that show every animation). It is a content
                            folder like /content, with its own index files.
```

The site reads its content from /content, or from the folder named by the CONTENT_DIR setting (relative to the project, or absolute). Only the browser tests set it (playwright.config.ts), so they never depend on the real lessons, and /content can be empty or change freely. (Status: draft, decided with the user in task 1.7)

## Functions and files
Related functions can stay together in one file. If a file grows too large, Claude suggests splitting it and the user decides; Claude never splits a file on its own. Each function does one job and stays short.

## Imports in the compiler
Files in src/compiler/ and vite.config.ts import each other with the file extension (`./parseDeck.ts`), because Vite loads the config, and everything it imports, straight through Node. The tsconfig option allowImportingTsExtensions allows it. src/app/ keeps imports without extension. Chosen by the user over hiding Vite's warning or keeping the old config loader.

## Naming
- React components: PascalCase, file name = component name (Callout.tsx).
- Other code: camelCase (parseDeck.ts).
- Tests: same name plus .test (Callout.test.tsx).
- Content: see ../content/content-structure.md.
