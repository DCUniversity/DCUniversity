# Writing content

Everything in this folder is lesson content, written in Portuguese (pt-BR). Folder and file names are in English.

## Before writing a deck
- Read docs/specs/content/slide-format.md (what a deck can contain), docs/specs/content/animation-catalog.md (the only animations allowed) and docs/specs/content/content-structure.md (folders and index files).
- First write the lesson as a teacher would, with no tool in mind: the explanation, the code, the examples, what to show on the board, and the questions to ask the student. Show it to the user and wait for approval. This script is a throwaway draft: it is not saved in the repo.
- Then turn the approved script into slides. If the slide format or the catalog cannot show something the script needs, tell the user instead of dropping it. A gap may mean a new animation or a change to the lesson.

## How to teach
- Show code or a concrete example first, then name the idea.
- Every idea has at least one piece of code or example on screen.
- One new idea per slide. Explain a new term the first time it appears.
- Go slowly. Trace short programs step by step, with variable boxes, before asking the student to think about them.
- Go back to the previous idea before adding the next one.

## Rules for a deck
- One deck is one topic, roughly 10 to 25 slides. One slide is one idea.
- Slides are only the Markdown the site understands. Never build a slide by hand, never use Markdown that slide-format.md does not allow.
- Animations only from the catalog. Use one only when it explains better than text.
- Code is shown, not run. Only Python code blocks for now.
- Do not add lesson metadata (level, prerequisites, time).

## Adding a deck
- Create the .md file in the right group folder and add its entry to the subject's index.json: a new short random id that is never reused, file, title, authors and summary (1 to 6 short sentences that say what the deck covers).
- The order in index.json is the order on the website.
- Run `npm test` after writing. The content tests must pass, and a parser error says the file, line and reason.
- The user checks the deck by eye on the site. Do not call a deck approved before they do.

## Tone and level
- The student is a university student: smart, but new to programming. Never talk down to them, and never explain as you would to a child.
- Friendly and conversational, in Portuguese (pt-BR). Talk to the student directly, for example "vamos ver o que acontece quando...".
- Examples and analogies are welcome, as long as they respect the student's intelligence. Use one only when it explains something better than plain words.
- Being slow and concrete is not being childish: show code and examples, one idea at a time, in a grown-up tone.
- Later, the audience may include school kids (see the root CLAUDE.md). When that happens, this section must be revisited.
