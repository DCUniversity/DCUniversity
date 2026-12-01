# Data structures
Status: draft, discussion in progress

## Content hierarchy
Subject > Group > Deck > Slide.
content/<subject>/<group>/<deck>.md

## Index files (JSON)
Titles are in Portuguese. The order of each list is the website order.

content/index.json
```json
{ "subjects": ["python"] }
```

content/python/index.json
```json
{ "title": "Python", "groups": [
  { "folder": "variaveis",
    "title": "Variáveis",
    "decks": [
      { "id": "k7f3qa",
        "file": "tipos",
        "title": "Tipos" } ] } ] }
```

"folder" is the group's folder name. "file" is the deck's file name without .md.
Tests must fail when an index and the folders or files do not match.

## Slide contents
A slide can hold:
- title
- short text
- lists
- code blocks
- an animation from the catalog
- callout boxes (e.g. Dica, Atenção)
- images
- tables

Callouts, images and tables are optional.

Code blocks may have step-by-step line highlighting. It is optional: without it, all lines are shown normally.

Syntax for each item belongs in the slide format spec.
Tables may need remark-gfm: discuss before adding it.

## Saved progress
Saved locally in the browser.

Each deck has a permanent "id" in its index entry: short and random (e.g. "k7f3qa"). It never changes when the deck is renamed or moved, and is never reused. Tests must fail on missing or duplicate ids.

Only the last slide is saved:
```json
{ "k7f3qa": { "slide": 7 } }
```
Returning opens that slide from its first step. If the deck now has fewer slides, open the last one.

If a deck is edited, the saved number is kept as it is.

## Parser errors
Decks are parsed at build time. The browser receives ready slide data, not Markdown.
The parser stops at the first error and the build fails.
An error gives the file, line, column and reason.

## Open
- Animation data
