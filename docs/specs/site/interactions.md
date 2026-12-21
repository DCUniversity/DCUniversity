# Interactions
Status: approved

## Moving through a deck
- On computers, a click on the slide goes forward.
- Right arrow and Space go forward. Left arrow goes back.
- Back undoes one step. At a slide's first step it goes to the previous slide, fully shown.
- Steps (Status: draft, chosen by the user): a slide with steps opens with no step shown yet (title and description only; no list item, no lit or revealed code line, no animation step). Each click shows the next step. After the last step, the next click goes to the next slide. A slide with N steps takes N clicks to finish. Going back from the first step (nothing shown yet) goes to the previous slide, fully shown.
- Counting steps (Status: draft): the number of steps of a slide is the sum over its blocks, top to bottom: every item and sub-item of a list is one step; a code block with steps, and each animation, has as many steps as it has. A slide with no steps is shown whole when it opens, and one click leaves it.
- A block with no steps (a paragraph, a table) that comes after a block with steps appears together with the last step before it, so text never shows ahead of the list or code above it. A block before the steps, or in a slide with no steps, is shown from the start. (Status: draft, found when checking the first deck)
- The cover is position 0 and has no steps. Going back from the first slide returns to the cover. Back on the cover, and forward on the end screen, do nothing.
- Text selection (Status: draft, changed by the user: selecting everywhere was awkward to navigate): only code can be selected, so it can be copied. All other text on a slide, and the end screen, cannot be selected. The click rule below stays, and now only matters in code: a click does not go forward when it is part of selecting text. On mouse down the page remembers whether some text is already selected, and on click it does not advance if text is selected now (drag or double click) or was selected when the mouse went down (the click only clears the selection). (Chosen by the user; Status: approved) Found by the browser tests (step 7): a browser does not clear a selection when the click lands on text that cannot be selected, so in that case the page clears it itself; a selection made by the same click (drag or double click) is kept. (Status: draft)
- On phones (a later step), tapping the right part of the screen goes forward and the left part goes back.
- The mouse cursor is the normal arrow everywhere, including over the slide that a click moves forward. It becomes a pointing hand only over a real button (Status: approved).

## Controls
- Moving the mouse shows icons at the bottom right: theme, home, back, forward. They fade when the mouse is idle.
- Esc goes to the homepage.
- Details (Status: draft): the bar shows when a deck opens and fades 2 seconds after the mouse last moved (0.3 s fade); a keyboard focus on a button brings it back. The back and forward buttons do what the arrow keys do. A click on the bar never counts as a click on the slide. The home button and Esc go to the empty address (#/), which shows the homepage. The bar is not on the error screen of a broken deck, but Esc works there.
- On the cover, the icons appear over the authors, on a partly transparent background (not a solid color).

## End screen
- Going forward from the last step of the last slide opens an end screen.
- It has a home button and a restart button, which goes back to the cover, and a button to the next deck. Its layout is in ../design/slides.md (Status: draft, chosen by the user). "Baixar exercícios" is a link to the PDF of the deck's exercises, at `exercises/<subject>/<level>/<group>/<deck file>.pdf` next to the site, with the `download` attribute set to the name the student sees (the deck title in lower case without accents, hyphens between words, then `-exercicios.pdf`). (Status: draft, see ../content/exercises-pdf.md.) In `npm run dev` the PDFs are not made, so the link leads to a missing file until `npm run pdf` has run.
- A finished deck reopens on its last slide, with the control icons showing.

## Theme
- The theme is switched with the theme icon. There is no keyboard shortcut.
- The theme used is: the student's saved manual choice; otherwise the computer's light or dark setting; otherwise light.
- A manual choice is saved in the browser, under the key dcu.theme, as the word light or dark. (Status: draft)
- How it works (Status: draft): the page carries data-theme="light" or "dark" on its root element, set by script before the first draw, and the CSS reads that attribute (not the media query). The computer's setting is read once, when the site opens.

## Settings (Status: draft, started 2026-12-21)
- The homepage top bar has a settings button (a gear icon, "Configurações") at the right, next to the theme button. It opens a small dropdown panel under the button (chosen by the user over a modal and a separate page). A click outside the panel, or Esc, closes it. The panel has a "Seu nome" field and a "Zerar progresso" button. More options can be added to it later.
- Reset (chosen by the user): the first click on "Zerar progresso" changes the button into a question ("Tem certeza? Isso apaga todo o progresso.") with "Zerar" and "Cancelar". "Zerar" erases the saved progress of every deck; "Cancelar", Esc or closing the panel goes back to the plain button. No browser pop-up.
- Reset clears only the progress (key dcu.progress). The theme, the last view and the name stay. The homepage then shows 0% everywhere at once.
- Name (chosen by the user): the "Seu nome" field is saved as the student types, with no save button, under dcu.name (see ../site/saved-data.md). It is not used anywhere yet.
- Only the homepage has it. The slides and the end screen do not.
- Debug mode (asked by the user, 2026-12-21): the panel has a "Modo debug" switch under the name. Its only effect is to turn off the deck lock below. It is saved under dcu.debug (see saved-data.md), is off at first, and stays when the progress is reset.

## Deck lock (Status: draft, asked by the user 2026-12-21)
- Inside a group, a deck opens only when the deck before it in the same group is done ("done" as in ../design/homepage.md: its last slide was reached). The first deck of every group is always open, so groups stay free to jump to (chosen by the user over a lock across the whole course). This replaces the earlier rule that any deck opens at any time.
- Homepage: a locked deck has a dimmed marker with a lock icon in place of its number, and it is not a link. The deck whose turn it is keeps the accent outline.
- Address: the address of a locked deck (a pasted or typed link, with or without a slide number) shows the homepage instead, with the address changed to #/. Nothing says why; the lock is visible on the homepage.
- Debug mode on: no deck is locked, on the homepage or by address.
- Done decks stay done, so a deck is locked only while the deck before it is not done. Resetting the progress locks them again (except the first of each group).

## Addresses
- Each slide has its own address, with #: #/python/basic/variables/types/7 (subject, level, group, deck, slide number).
- The deck is named by its folders and file name, not by its id (chosen by the user over the id alone and over path plus id). Renaming a file, group or level breaks links already sent; that is accepted.
- The address of a deck with no slide number (#/python/basic/variables/types) opens the last slide the student saw in it, or the cover when nothing is saved (decided with the user: the site is for studying, so going back to where the student was matters more than links). The slide number is a whole number from 1 up; a number past the last slide opens the last slide. Anything else (a zero, a negative, a fraction, text, a missing or extra part, a name that is not in the content) is an unknown address. (Status: draft)
- Moving through a deck rewrites the address in place (no new entry in the browser history for each slide), so the Back button leaves the deck. The cover has the address without a number (so reloading it resumes the last slide seen); the end screen keeps the address of the last slide. (Status: draft)
- An unknown address shows a simple "page not found" screen with a link to the homepage. (Status: draft)
- An empty address (nothing, #, or #/) shows the homepage and is left as it is. (Status: draft)
- Opening a slide's address shows that slide, so a specific slide can be sent to a student.
- Addresses do not change how saved progress works: it is always the last slide seen, including one opened from a sent link.
