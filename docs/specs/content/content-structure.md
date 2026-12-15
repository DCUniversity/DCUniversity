# Content structure
Status: approved

## Content hierarchy
Subject > Level > Group > Deck > Slide.
content/<subject>/<level>/<group>/<deck>.md
Images live in two places:
- content/<subject>/<level>/<group>/images/: images of one group's decks. Most images go here.
- content/<subject>/images/: images shared across the subject.

Neither is a level, group or deck, and the index tests must ignore both.

## Index files (JSON)
Titles are in Portuguese. Folder and file names are in English, and so are addresses (e.g. basic/variables/types). The order of each list is the website order.

content/index.json
```json
{ "subjects": ["python"] }
```

content/python/index.json
```json
{ "title": "Python", "levels": [
  { "folder": "basic",
    "title": "Básico",
    "groups": [
      { "folder": "variables",
        "title": "Variáveis",
        "decks": [
          { "id": "k7f3qa",
            "file": "types",
            "title": "Tipos",
            "subtitle": "...",
            "authors": "..." } ] } ] } ] }
```

"folder" is the folder name of the level or group. "file" is the deck's file name without .md.
"authors" is required and shown on the deck's cover. "subtitle" is optional. Tests must fail when a deck has no authors.
Tests must fail when an index and the folders or files do not match.

Each deck has a permanent "id" in its index entry: short and random (e.g. "k7f3qa"). It never changes when the deck is renamed or moved, and is never reused. Tests must fail on missing or duplicate ids.
