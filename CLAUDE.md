# What is the project
DCUniversity is a free, open teaching environment. Content is in Portuguese. It starts as a personal project to help one university student struggling with programming, and later should help school kids get into good high schools.

- **Phase 1:** a website that serves animated slides of Python.
- **Phase 2 (later):** Duolingo-style interactive lessons (run code, quizzes, fix the bug, learn syntax). This is a separate module from the slides, not designed yet.
- **Later:** a Math module. The engine must stay subject-agnostic.

# How the slides work
The website is an engine that reads a Markdown-based slide format and renders animated slides. Slides are never hand-built. Once the site exists, your job is only to write the Markdown the site understands.

- Hierarchy: **Subject** (folder, e.g. python) > **Level** (folder, e.g. basic) > **Group** (folder) > **Deck** (one .md file, one topic) > **Slide** (one idea).

- The homepage shows one subject at a time: its levels and groups, and the decks of the chosen group.
- Click-to-advance navigation. Syntax highlighting always. Code is shown, not run.
- Students jump freely between groups. Inside a group, a deck opens only after the one before it is done; a debug mode in the settings turns this lock off. Progress (last slide, slides seen and whether each deck is done) is saved locally.
- Animations are a closed, reusable catalog the format can call. They are less flexible by design. Adding one means updating its spec and the engine.
- Parser errors must say exactly where and why, since you are the main author of the content.
- No lesson metadata (level, prerequisites, time) for now.

# Constraints
- Free, static hosting. Everything runs in the browser. No accounts, no backend.
- Light and dark themes. Desktop first; phone support later. Offline/installable later.
- No performance budget for now.
- Older browsers are not a target for now.
- Code highlighting: only Python is needed for now. Java and JavaScript might be added in the future, but this is very uncertain.

# How to work (spec-driven development)
- Every feature gets a spec in /docs, written by you and approved by the user BEFORE any code is written.
- Specs are split by topic (e.g. slide format, animation catalog, visual style, interactions, data structures, file layout). Read the relevant spec before working on that area.
- Specs stay as living reference. If the code needs to differ from a spec, update the spec first and get approval.
- Every function must have at least one unit test. Also test the parser, validation of all content files, rendering and navigation. Tests live in /tests, not next to the source code.
- Discuss any new tool with the user before adding it as a dependency.
- Write down each decision as soon as it is made, in the spec it belongs to (marked "Status: draft" until approved). Do not wait for the spec to be finished, and do not rely on memory. Recording a decision the user has just made needs no separate plan approval.

# How to discuss and decide
- Never recommend anything (a tool, a library, an approach) without showing the user a comparison of the options first.
- Work one step at a time. Discuss one topic at a time and never bundle several decisions into the same discussion. Wait for the user's decision before moving to the next topic.
- When comparing tools, do not use learning curve as a criterion. This is an AI-first, spec-driven project, so what matters is documentation availability (quality, completeness, examples, and how well it is covered in AI training data and up-to-date references).
- When a comparison rates anything on a scale (low/medium/high, very high, etc.), such as compatibility, performance, size, accuracy, documentation or AI coverage, state what each rating is based on: a measurement, a cited source, or Claude's own impression. Mark unverified ratings as such, and never present an impression as a measured fact. Prefer concrete facts (sizes, supported versions, documented behaviours) over scale ratings.
- Before writing anything to CLAUDE.md, show the user the exact text to be added and wait for approval.
- Before writing anything anywhere else (code, specs, content), show the user the plan first and wait for approval.
- Commits: you may commit and push on your own, one commit at a time (one finished sub-step per commit). Never mix unrelated work in one commit. Before committing, tell the user in your reply which files are being changed. After committing and pushing, show the commit hash, message and file list.
- History: this replaces an earlier rule that every commit message and file list had to be approved before committing, and that pushing was forbidden (changed during task 1.6, at step 3c). On 2026-12-21 the user asked to be told which files are being changed before each commit.
- Whenever a question can be answered by picking from choices (yes/no, choosing between stacks or other options, etc.), ask it with the AskUserQuestion tool. Use plain text only for questions that need an elaborate answer.
- Text written before an AskUserQuestion box may not be visible to the user, so put everything needed to decide inside the box: each option's example, advantages and disadvantages go in its preview.

# What should the main file structure be?
In the main folder, keep only project-level files: LICENSE, README.md, CLAUDE.md, and the configuration files the chosen tools require (e.g. package.json). Source code goes in /src, specs in /docs, lesson content (the Markdown decks, organized as subject/level/group/deck.md) in /content, and all automated tests in /tests (kept separate from the source, mirroring the structure of /src). The /docs folder has all the instructions you have to follow to build the website or the slides. The /docs, /src, /content and /tests folders will be the only folders you will be allowed to access. You shouldn't access anything else. If you need to access other folders, ask for permission.

# Problems log
- Mistakes and recurring problems are recorded in docs/problems/ so they are not repeated.
- When a mistake or recurring problem happens, propose an entry, following the format in docs/problems/problems.md.

# Navigation map
- docs/roadmap/roadmap.md: read at the start of a session, then the current step's file.
- docs/problems/problems.md: read at the start of a session.
- docs/specs/index.md: read before working on any area; it says which spec to read. List new specs there.
