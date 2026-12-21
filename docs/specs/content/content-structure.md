# Content structure
Status: approved

## Content hierarchy
Subject > Level > Group > Deck > Slide.
content/<subject>/<level>/<group>/<deck>.md
Images live in two places:
- content/<subject>/<level>/<group>/images/: images of one group's decks. Most images go here.
- content/<subject>/images/: images shared across the subject.

Neither is a level, group or deck, and the index tests must ignore both.

Exercise documents (Status: draft, my assumption while the user was away: the user said I could assume things) live in content/<subject>/<level>/<group>/exercises/<deck file>.md, one Markdown file per deck, with the same file name as the deck. A group's "exercises" folder is ignored by the index tests, like "images". The format of these files and how they become the downloaded document are in course-design.md.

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

"summary" (Status: draft, chosen by the user) is a list of short sentences, written by hand, saying what the deck covers. It is the check-marked list on the end screen (see ../design/slides.md). It is required: a deck with no summary, an empty list, or an item that is not text or is blank is an error that names the index file and the deck. Example: `"summary": ["Texto, números e verdadeiro ou falso", "Como descobrir o tipo de um valor"]`. At most 6 items (Status: draft, set by me from the room on the end screen: 66 px per line between the top of the list and the footer); more is an error.
Tests must fail when an index and the folders or files do not match.

## Errors in the index (Status: approved)
A problem in an index file or in the folders (missing file, invalid JSON, missing or duplicate id, no authors, index and folders that do not match) throws a ContentError: it has a file and a reason, no line or column. A problem inside a deck's Markdown stays a DeckError (file, line, column, reason). Chosen by the user over plain errors and over a DeckError with a made-up position.

The checks run when the content is loaded, so they stop `npm run dev` and `npm run build`, and the content test fails too:
- A deck with a missing or blank id, or missing or blank authors, is an error. It names the index file and the deck.
- Two decks with the same id, anywhere in the content, are an error. It names both decks and the index of the second.
- A folder or .md file that the indexes do not list is an error, at every level: a folder of content/ that is not a subject, a folder of a subject that is not a level, a folder of a level that is not a group, a .md file of a group that is not a deck, and any folder inside a group. The error names the path.
- The folders named "images" are skipped in a subject and in a group (see the two image places above). Folders whose name starts with a dot are skipped everywhere. Files other than .md are skipped.
- A listed folder or deck file that does not exist is an error too (the deck file case already existed).

Each deck has a permanent "id" in its index entry: short and random (e.g. "k7f3qa"). It never changes when the deck is renamed or moved, and is never reused. Tests must fail on missing or duplicate ids.
