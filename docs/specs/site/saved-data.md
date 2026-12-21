# Saved data
Status: approved

Everything is saved locally in the browser.

## Progress
Progress is saved under each deck's permanent id (see ../content/content-structure.md). For each deck the last slide, the slides seen and whether the deck is done are saved:
```json
{ "k7f3qa": { "slide": 7, "seen": [1, 2, 3, 7], "done": false } }
```
What "done" means and how percentages are counted is in ../design/homepage.md.

Returning opens the last slide from its first step. If the deck now has fewer slides, open the last one. If a deck is edited, the saved number is kept as it is.

## Other saved values
- The theme the student chose by hand (see interactions.md).
- The student's name (Status: draft, 2026-12-21), under the key dcu.name, as plain text: trimmed, at most 40 characters, and a missing or empty value means no name. Saved as the student types. Not used anywhere yet, and not erased by resetting the progress (see interactions.md, Settings).
- Debug mode (Status: draft, 2026-12-21), under the key dcu.debug, as the text "1" when on; anything else, or no value, means off. Not erased by resetting the progress.
- Resetting the progress (Status: draft) empties the key dcu.progress only (saves `{}`), so every deck is at 0% and opens on its cover.
- The subject and group the student last had open (see ../design/homepage.md). (Status: draft) Saved under the key dcu.view as `{ "subject": "python", "level": "basic", "group": "variables" }`, the folder names. When the saved subject, level or group no longer exists, the homepage opens the first group of the saved subject, or of the first subject.
