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
- The subject and group the student last had open (see ../design/homepage.md).
