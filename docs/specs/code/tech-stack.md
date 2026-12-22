# Technology choices and why

## Base: TypeScript + React + Vite
- ESM everywhere (remark is ESM-only): "type": "module" in package.json, no
  CommonJS config files.

## Tests: Vitest and Playwright
- Vitest for unit tests.
- Playwright for browser tests (navigation, resume, real layout). Installed in
  step 7 of task 1.6 (`@playwright/test`, dev dependency), with Playwright's own
  Chromium (chosen by the user over the installed Edge, for the same result on
  any machine). `npm run test:e2e` runs them; `npm test` stays Vitest only. They
  start their own Vite on port 5198, never the `npm run dev` one (Status: draft).
- Components are tested with @testing-library/react in jsdom (a simulated page
  inside Node). Chosen over happy-dom and Vitest browser mode. Accepted cost:
  jsdom does no layout, so sizes and positions are not tested this way.

## Fonts: bundled through npm
- Open Sans and JetBrains Mono come from the @fontsource packages
  (@fontsource/open-sans, @fontsource/jetbrains-mono), so Vite copies the
  files into the site.
- Chosen over font files kept by hand in the project (manual updates) and over
  a Google Fonts link (needs internet, so no offline use later; sends every
  visitor's address to Google).
- Accepted cost: two more dependencies and a larger first download, which the
  browser then caches.

## Zip files: fflate (Status: draft, 2026-12-22)
- The exercise download is a zip (content/exercises-pdf.md). The build makes it
  with fflate's `zipSync` (fflate 0.8.4, MIT, no dependencies; dev dependency,
  build only). Chosen by the user over our own zip writer on Node's zlib and over
  jszip (4 dependencies, asynchronous API only).

## Markdown parser: remark (slides only)
- Chosen: gives a syntax tree with line and column on every node, which our
  precise parser errors need. Phase 2's stack is not decided: it is not tied to
  the current one and may or may not differ. So Phase 2 did not influence this
  choice.
- markdown-it discarded: line ranges only, no columns.
- marked discarded: weak error positions, hard to extend with custom syntax.
- MDX discarded: puts JSX in content, against "I only write Markdown".
- Accepted cost: ESM-only (no problem, we use no CommonJS).
- Runs at build time, not in the browser: the browser receives ready slide data,
  so a broken deck is never published.
- remark-gfm added for tables: chosen over our own table block (not standard
  Markdown) and over dropping tables.
- remark-directive added for marked blocks (:::name{settings}): chosen over our
  own micromark extension and over fenced blocks (Markdown inside them would not
  be parsed by remark). It only builds the tree; our code turns blocks into
  slide data. ESM-only. Version to be checked with npm before pinning.
- Literal blocks (large, steps, variables, list) use fenced blocks instead, so
  Markdown never changes their content. Chosen over ::: with a fence inside
  (more lines) and our own marker (parser extension).

## Node type definitions: @types/node
- Chosen by the user (no alternatives compared, at the user's request): dev
  dependency, with `"node"` added to `types` in `tsconfig.json`. Needed because
  the compiler and the test helpers use Node's built-in modules (`node:fs`,
  `node:url`) and `tsc` checks `src/` and `tests/` together.

## Getting content into the site: our own small Vite plugin
- Chosen by the user: `src/compiler/content/contentPlugin.ts`, a small plugin of ours. It
  calls `loadContent` and exposes the result as a virtual module
  (`virtual:content`); it watches `content/` so saving a deck reloads the page.
  A broken deck fails the build with its error (file, line, column, reason).
- Ready-made Markdown plugins discarded: the ones found (vite-plugin-markdown,
  vite-plugin-md, vite-plugin-mdx) output HTML, Vue or MDX, and two of them use
  markdown-it or MDX, already discarded above. None was found that produces our
  slide data or our error positions. Only package pages were read: versions and
  maintenance were not checked.
- Accepted cost: we maintain it. Vite plans to replace `handleHotUpdate` with
  `hotUpdate`, so a small update may be needed later.

## Syntax highlighter: Shiki with the Oniguruma (WASM) engine
- Chosen: can target lines and parts of a line, and has many dark themes.
- Prism discarded: its line-highlight plugin documents whole lines only.
- highlight.js discarded: no built-in line highlighting.
- Lezer/CodeMirror discarded: built for editors (not researched in depth).
- Own tokenizer discarded: we prefer a library.
- Switching layer discarded: not trivial, and not wanted.
- JavaScript regex engine discarded: WASM is the engine the grammars were
  written for. Page freezes and slowness were reported with the JavaScript
  engine (HCL, Go, TypeScript, not Python). Its smaller download matters
  little to us.
- Where it runs (Status: approved, chosen by the user at step 3d of task 1.6): at build time, in the compiler. The slide data keeps every code line as colored pieces `{ text, light, dark }`, with one color per theme, so the browser never loads Shiki, its WASM engine or the grammar, and offline use later needs nothing extra for coloring. The user wants the site to work offline later, so static data is preferred where possible.
- Chosen over coloring in the browser (the engine would be downloaded in the background, with plain code as the fallback while it loads or when it cannot load) and over keeping ready-made HTML. The in-browser engine stays an option for Phase 2, when the site must color code typed by a student, which does not exist at build time.
- Accepted costs: one asynchronous step in the compiler (the highlighter is started once before the content is read; parseDeck itself stays synchronous), and more data per deck.
- Measured at 3d (Node 26, Shiki 4.6.1, Oniguruma engine, github-light and github-dark): the engine starts in about 50 ms, 4 lines took 26 ms, and each piece comes back with both a light and a dark color, matching the GitHub colors in design/theme.md.
- Tested (Shiki 4.6.0, Node, Oniguruma, github-dark theme; 2026-12-02):
  - f-strings: placeholders, format specs (:03d), conversions (!r), nested
    quotes and triple-quoted f-strings are tokenized. Quirk: in {idade + 1} the
    closing brace shares the number token's scope.
  - match/case: match and case are keywords. Patterns after case ([x, y],
    {"a": 1}) are mostly plain, with no special color. No error.
  - decorators: @dataclass and @app.route(...) are recognized, with arguments.
  - Variable names are not distinguished (plain), so large code lines will not
    color them separately.
  - Speed: engine startup 167 ms; each sample 2 to 79 ms, the first slowest.
- Not tested: in a browser, page freezes, and the real theme colors.

## Images: Vite asset imports (Status: approved)
- Chosen by the user at step 3e of task 1.6: the content plugin writes an `import` for each image used by a deck into the virtual content module, and the slide data points to the imported address. Vite then copies the file into `dist/assets` with a content hash in its name, the same way in dev and in the build.
- Chosen over our own copy and serve (readable addresses, but two code paths to write and test, and no hashing, so a changed image could stay stale in a cache) and over keeping images outside content/ (breaks the agreed structure and the same-name check).
- Accepted costs: the plugin produces JavaScript with imports instead of plain JSON (one small function, `contentModule`), and image addresses are hashed, not readable. Hashed names suit the offline work later.

## Icons: Lucide (Status: draft)
- Chosen by the user at step 4 of task 1.6, from a side-by-side artifact of seven open sets (Lucide, Tabler, Phosphor, Heroicons, Bootstrap Icons, Material Symbols, Remix Icon). Licensing was not a filter: open source or free for commercial use.
- Lucide: license ISC, thin rounded outlines, official React package `lucide-react` (1.94.0, released 2026-12-17 on npm). Has all the icons the controls need: sun, moon, house, arrow-left, arrow-right.
- Chosen over Tabler (similar style, heavier lines, bigger catalog), Phosphor (no release for about 7 months at the time), Material Symbols, Bootstrap Icons and Remix Icon (no official React component) and Heroicons (small catalog).
- Accepted cost: outline style only (no filled or bold variants); one more dependency. Only the icons we import end up in the site.
- How (chosen by the user): install the `lucide-react` package and import each icon as a React component, rather than copying the five SVG files (2,113 bytes in total) into `src/`. Chosen because later icons (Math module, exercises) are then one import each, and the package handles the ISC notice. Cost: one dependency and a large folder in node_modules (37 MB unpacked, not shipped); only the imported icons should end up in the built site, to be checked on the build when it is added.
- Added when the control bar is built.

## Animation: Motion
- Chosen: React fit, layout animations, SVG line drawing and morphing.
- GSAP discarded: more manual work in React (judgment), proprietary license.
- react-spring discarded: could not confirm maintenance or React 19 support.
- Anime.js discarded: less natural in React (judgment), though its explicit
  timelines are a strength.
- AutoAnimate discarded: too narrow for diagrams and memory steps.
- React ViewTransition discarded: not clearly stable.
- Web Animations API discarded: not a library.
- Accepted cost: layout animations do not work on SVG, so arrows that follow
  memory boxes need our own work.
- Installed at step 5f of task 1.6: `motion` 15.0.3 (MIT, supports React 18 and 19, released 2026-12-15), imported from `motion/react`. It made the built JavaScript bigger: 246.8 kB before, 355.2 kB after (115.3 kB gzipped), measured with `npm run build`. There is no size budget for now. What it does on the site is in design/slides.md, Motion. (Status: draft)

## No check of animation values against Python
- Dropped: the goal is that slides render correctly, not that the code in them
  is right.
- Accepted cost: a wrong value can reach the student.
