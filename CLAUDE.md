# What is the project
DCUniversity is a free, open teaching environment. Content is in Portuguese. It starts as a personal project to help one university student struggling with programming, and later should help school kids get into good high schools.

- **Phase 1:** a website that serves animated slides of Python.
- **Phase 2 (later):** Duolingo-style interactive lessons (run code, quizzes, fix the bug, learn syntax). This is a separate module from the slides, not designed yet.
- **Later:** a Math module. The engine must stay subject-agnostic.

# How the slides work
The website is an engine that reads a Markdown-based slide format and renders animated slides. Slides are never hand-built. Once the site exists, your job is only to write the Markdown the site understands.

- Hierarchy: **Group** (folder) > **Deck** (one .md file, one topic, roughly 10-25 slides) > **Slide** (one idea).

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

# How to work (spec-driven development)
- Every feature gets a spec in /docs, written by you and approved by the user BEFORE any code is written.
- Specs are split by topic (e.g. slide format, animation catalog, visual style, interactions, data structures, file layout). Read the relevant spec before working on that area.
- Specs stay as living reference. If the code needs to differ from a spec, update the spec first and get approval.
- Every function must have at least one unit test. Also test the parser, validation of all content files, rendering and navigation. Tests live in /tests, not next to the source code.
- Chosen stack: TypeScript + React + Vite.
- Test tools: Vitest for unit tests; Playwright for browser tests (navigation, resume). Do not install Playwright until the website work starts.
- Other tools (Markdown parser, syntax highlighter, animation) are NOT chosen yet. Discuss them with the user before adding any dependency.

# What should the main file structure be?
In the main folder, keep only project-level files: LICENSE, README.md, CLAUDE.md, and the configuration files the chosen tools require (e.g. package.json). Source code goes in /src, specs in /docs, lesson content (the Markdown decks, organized as subject/group/deck.md) in /content, and all automated tests in /tests (kept separate from the source, mirroring the structure of /src). The /docs folder has all the instructions you have to follow to build the website or the slides. The /docs, /src, /content and /tests folders will be the only folders you will be allowed to access. You shouldn't access anything else. If you need to access other folders, ask for permission.

# Navigation map
No specs exist yet. When they are created, list each one here with a one-line note on when to read it.
