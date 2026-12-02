# Step 1: Slides website
Goal: a student can open the site and study animated Python slides.
Each spec needs the user's approval before the next task depends on it.

## Tasks, in order
1.1 Spec: slide format
1.2 Spec: file layout
1.3 Spec: animation catalog
1.4 Spec: visual style (dark theme)
1.5 Spec: interactions (navigation, saved progress, homepage)
1.6 Build the website, with tests (install Playwright at this point)
1.7 Write the first Python decks
1.8 Publish on free static hosting (host not chosen)

## Done when
- The site is published and a student can open a deck, click through it and
  return to the last slide seen.
- All tests pass, including validation of all content files.

## Open items
- Test Shiki's Python grammar on f-strings, match and decorators.
- Test that Motion can skip to the next step on a fast click.
- Shiki Magic Move: postponed (see ../tech-stack.md).
- Slide format: syntax for slides, titles, steps, callouts, images, tables (docs/slide-format.md has only parser errors so far).
- Nested lists in the list diagram.
- remark-directive for marked blocks: discuss before adding.
- Design the site configuration file: a single place for values that may change (the footer text is the first one). Decide what else belongs there, and where it lives.
- Python check for animation steps and remark-gfm for tables: discuss before adding.
