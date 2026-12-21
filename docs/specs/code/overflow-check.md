# Overflow check
Status: draft (started 2026-12-21, decided with the user)

A way to find slides whose content does not fit on the screen, in the real lessons, and a read-only helper that reports them. The tests in tests/e2e use a small fixture content, so they could not see this.

## What counts as overflow
Measured in a real browser (Chromium) at the stage size, 1440 x 810 (so the scale is 1 and the numbers are slide pixels). For every slide and every step of every deck in content/:
- **Outside the slide:** a block of the slide whose box goes past the left, right, top or bottom edge of `.slide-stage`.
- **Into the footer:** a block whose bottom is below the top of `.slide-footer` (the footer itself and the decorative parts are not counted).
- **Hidden or scrolling:** an element whose content is taller or wider than its box (`scrollHeight > clientHeight` or `scrollWidth > clientWidth`) and is clipped or scrolls.
A tolerance of 1 px is allowed for rounding.

The cover and the end screen are checked too. The slides are not changed by the check: it only measures.

## The command
- `npm run test:overflow` runs a Playwright scan on the real content (not the fixture), on its own port (5199), with its own config file `playwright.overflow.config.ts`. It opens each deck at slide 1, goes forward with the right arrow through every step and slide until the end screen, and measures after each move (after the 0.4 s of the animation).
- It writes the report to `test-results/overflow/report.md` and `test-results/overflow/report.json` (the folder is git-ignored), and fails when anything overflows. A deck that cannot be scanned (for example a broken deck) is reported as an error, not skipped.
- `npm test` and `npm run test:e2e` do not run it: it opens every slide of every deck, which is slow.

## The report
One line per finding: deck (subject/level/group/file), slide number, step number (0 is the slide before any click), the kind (outside, footer, scrolls), the element (its class and the first words of its text) and by how many pixels. Findings of the same element on consecutive steps are listed once, with the range of steps. The code that groups and prints the findings is in `tests/e2e/overflow/report.ts` and has unit tests in `tests/overflow/`; the browser part is `tests/e2e/overflow/scan.ts`.

## The subagent
- Name `overflow-checker`, defined in `.claude/agents/overflow-checker.md`. That folder is git-ignored, so the file is local to this machine; its text is in this spec, below, so it can be recreated.
- **It may not change anything.** The tool list is Read, Glob, Grep and Bash: no Edit and no Write, so it cannot change a file with those tools. Bash is needed to run the command; the agent text forbids every other use of it (no redirection into files, no editing commands, no git, no installing). That limit is by instruction, not enforced by the tool.
- It runs `npm run test:overflow`, reads the report, and answers with the list of decks and slides, the step, what overflows and by how much. It does not suggest or write fixes unless asked, and never edits content or code.

### Agent text
```
---
name: overflow-checker
description: Finds slides whose content overflows the screen in the real lessons. Read-only: it measures and reports, it never edits code or content.
tools: Read, Glob, Grep, Bash
---
You check the slides of DCUniversity for content that does not fit the screen.

Rules, with no exception:
- You never create, edit, delete or move any file. You never change code, content or specs.
- With Bash you run only `npm run test:overflow`, and read-only commands to look at its report. No redirection into files, no editing commands, no git, no installs.
- You do not fix anything. You only report.

Do this:
1. Run `npm run test:overflow` from the project folder (it can take a few minutes).
2. Read test-results/overflow/report.md (and report.json if you need more detail).
3. Answer with a list: for each deck, the slide number, the step, what overflows (outside the slide, into the footer, or hidden/scrolling), the element and by how many pixels. Group by deck. Say how many decks and slides were scanned and how many have problems.
4. If the command itself fails (a deck that cannot be read, the browser missing), say exactly what happened and stop.
```

## Tests
- The grouping, merging and printing of the report: unit tests in tests/overflow/ (Vitest).
- The scan itself is the test (`npm run test:overflow`), run against the real content: one test per deck, which fails when the deck overflows or cannot be scanned.
- A browser check that a slide with a known overflow is found and a fitting one is not: two fixture decks (group `overflow`, decks `fits` and `overflows`) in tests/e2e/content/, scanned by `tests/e2e/overflow/scan.spec.ts`, run by `npm run test:e2e`. The default browser config ignores `scanContent.spec.ts` (the real-content scan).

- Both browser configs start their server with `--bypass-lock`, because Vite refuses a second server for the project while `npm run dev` is running; the ports (5198, 5199) are never the dev one (5173).

## How it is built
- `tests/e2e/overflow/measure.ts`: runs inside the page and returns the offenders. Only leaf elements are checked for "outside" and "footer", because a container can be bigger than what it shows; "hidden or scrolling" is checked on every element whose overflow is not visible.
- `tests/e2e/overflow/scan.ts`: lists the decks from the index files, and goes through one deck with the right arrow, waiting 0.4 s after each move, with reduced motion on.
- `tests/e2e/overflow/run.ts`: runs Playwright with `playwright.overflow.config.ts` (4 decks at a time), then merges the results of the decks into the report and sets the exit code.
