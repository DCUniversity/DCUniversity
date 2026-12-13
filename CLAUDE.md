# What is the project
DCUniversity is a free, open teaching environment. Content is in Portuguese. It starts as a personal project to help one university student struggling with programming, and later should help school kids get into good high schools.

- **Phase 1:** a website that serves animated slides of Python.
- **Phase 2 (later):** Duolingo-style interactive lessons (run code, quizzes, fix the bug, learn syntax). This is a separate module from the slides, not designed yet.
- **Later:** a Math module. The engine must stay subject-agnostic.

# How the slides work
The website is an engine that reads a Markdown-based slide format and renders animated slides. Slides are never hand-built. Once the site exists, your job is only to write the Markdown the site understands.

- Hierarchy: **Subject** (folder, e.g. python) > **Group** (folder) > **Deck** (one .md file, one topic, roughly 10-25 slides) > **Slide** (one idea).

- The homepage lists groups and decks, mirroring the folder structure.
- Click-to-advance navigation. Syntax highlighting always. Code is shown, not run.
- Students jump freely between decks. Progress (last slide of each deck) is saved locally.
- Animations are a closed, reusable catalog the format can call. They are less flexible by design. Adding one means updating its spec and the engine.
- Parser errors must say exactly where and why, since you are the main author of the content.
- No lesson metadata (level, prerequisites, time) for now.

# Constraints
- Free, static hosting. Everything runs in the browser. No accounts, no backend.
- Dark theme first. Desktop first; phone support later. Offline/installable later.
- No performance budget for now.
- Older browsers are not a target for now.
- Code highlighting: only Python is needed for now. Java and JavaScript might be added in the future, but this is very uncertain.

# How to work (spec-driven development)
- Every feature gets a spec in /docs, written by you and approved by the user BEFORE any code is written.
- Specs are split by topic (e.g. slide format, animation catalog, visual style, interactions, data structures, file layout). Read the relevant spec before working on that area.
- Specs stay as living reference. If the code needs to differ from a spec, update the spec first and get approval.
- Every function must have at least one unit test. Also test the parser, validation of all content files, rendering and navigation. Tests live in /tests, not next to the source code.
- Chosen stack: TypeScript + React + Vite.
- Test tools: Vitest for unit tests; Playwright for browser tests (navigation, resume). Do not install Playwright until the website work starts.
- Markdown parser (for the slides only): remark (unified ecosystem). It is ESM-only, so the project uses ESM everywhere (`"type": "module"` in package.json, no CommonJS config files). Tables use remark-gfm. Marked blocks (:::) use remark-directive.
- Syntax highlighter: Shiki, used directly (no layer for swapping highlighters), with the Oniguruma (WASM) regex engine.
- Animation library: Motion.
- Discuss any new tool with the user before adding it as a dependency.

# How to discuss and decide
- Never recommend anything (a tool, a library, an approach) without showing the user a comparison of the options first.
- Work one step at a time. Discuss one topic at a time and never bundle several decisions into the same discussion. Wait for the user's decision before moving to the next topic.
- When comparing tools, do not use learning curve as a criterion. This is an AI-first, spec-driven project, so what matters is documentation availability (quality, completeness, examples, and how well it is covered in AI training data and up-to-date references).
- When a comparison rates anything on a scale (low/medium/high, very high, etc.), such as compatibility, performance, size, accuracy, documentation or AI coverage, state what each rating is based on: a measurement, a cited source, or Claude's own impression. Mark unverified ratings as such, and never present an impression as a measured fact. Prefer concrete facts (sizes, supported versions, documented behaviours) over scale ratings.
- Before writing anything to CLAUDE.md, show the user the exact text to be added and wait for approval.
- Before writing anything anywhere else (code, specs, content), show the user the plan first and wait for approval.
- Whenever a question can be answered by picking from choices (yes/no, choosing between stacks or other options, etc.), ask it with the AskUserQuestion tool. Use plain text only for questions that need an elaborate answer.
- Text written before an AskUserQuestion box may not be visible to the user, so put everything needed to decide inside the box: each option's example, advantages and disadvantages go in its preview.

# What should the main file structure be?
In the main folder, keep only project-level files: LICENSE, README.md, CLAUDE.md, and the configuration files the chosen tools require (e.g. package.json). Source code goes in /src, specs in /docs, lesson content (the Markdown decks, organized as subject/group/deck.md) in /content, and all automated tests in /tests (kept separate from the source, mirroring the structure of /src). The /docs folder has all the instructions you have to follow to build the website or the slides. The /docs, /src, /content and /tests folders will be the only folders you will be allowed to access. You shouldn't access anything else. If you need to access other folders, ask for permission.

# Problems log
- Mistakes and recurring problems are recorded in docs/problems/ so they are not repeated.
- Layout: problems.md is the index. Folders group by kind of work, with one file per problem.
- Each file has: title, Status, Date, Problem, Cause, Tried, Rule.
- The index lists each problem with a link, status and rule. Keep it in sync with the files.
- When a mistake or recurring problem happens, propose an entry.

# Navigation map
When specs are created, list each one here with a one-line note on when to read it.
- docs/specs/tech-stack.md: read before adding, replacing or questioning a library.
- docs/roadmap/roadmap.md: read at the start of a session, then the current step's file.
- docs/problems/problems.md: read at the start of a session.
- docs/specs/data-structures.md: read before changing content layout, index files or data types.
- docs/specs/slide-format.md: read before writing decks or changing the parser.
- docs/specs/file-layout.md: read before creating, moving or renaming files or folders.
- docs/specs/animation-catalog.md: read before using, adding or changing an animation.
