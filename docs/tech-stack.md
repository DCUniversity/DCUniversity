# Technology choices and why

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
- Accepted costs: larger download, asynchronous loading.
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

## Python for the animation step check
- Chosen: the Python installed on the machine, called by the tests. No new npm
  dependency.
- Pyodide (Python in WebAssembly) discarded: new dependency with a large
  download, slower start, and not the Python used daily.
- No check discarded: a wrong value would reach the student.
- Accepted cost: Python must be installed wherever tests run, including a future
  CI service.
- Minimum version: Python 3.10 (the match statement needs it).
