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
- Not tested yet: Python grammar on f-strings, match and decorators.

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
- Not tested yet: skipping to the next step on a fast click.

## Postponed: Shiki Magic Move (@shikijs/magic-move)
- Animates one version of a code block into the next. Add it later only if
  needed, after discussing it with the user.
- Not checked: whether it can skip to the end on a fast click.
