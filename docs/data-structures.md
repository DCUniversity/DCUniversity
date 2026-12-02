# Data structures
Status: approved (nested lists in the list diagram still open)

## Content hierarchy
Subject > Group > Deck > Slide.
content/<subject>/<group>/<deck>.md
Each subject folder also has an images folder: content/<subject>/images/. It is not a group, and the index tests must ignore it.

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
        "title": "Tipos",
        "subtitle": "...",
        "authors": "..." } ] } ] }
```

"folder" is the group's folder name. "file" is the deck's file name without .md.
"authors" is required and shown on the deck's cover. "subtitle" is optional. Tests must fail when a deck has no authors.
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

## Site configuration
Values that may change live in one file, src/config.json. Names are in English, values in Portuguese.
```json
{ "siteName": "DCU Computational University",
  "footer": "DCU Computational University",
  "homepageText": "...",
  "defaultTheme": "dark",
  "language": "pt-BR" }
```
siteName: homepage heading and browser tab. footer: text at the bottom left of every slide. homepageText: short text on the homepage. defaultTheme: dark for now. language: language of the site's own text for students (parser errors are always in English). Tests must fail when a value is missing. Other values may be added later through this spec.

## Parser errors
See slide-format.md.

## Animation steps
The steps of an animation are written in the deck, one per click. A test runs the deck's Python code and fails when a written value differs from what Python gives, reporting file, step, written value and real value.
The check calls the Python installed on the machine, so Python is needed wherever the tests run.
Steps that illustrate something that is not real code can turn the check off.
Syntax belongs to the slide format spec.

### Variable boxes
One animation can show several variables at once, with no limit on their number. Any value type can be shown. Each step states the full state: every variable with its value. A variable that appears for the first time shows up; a changed one updates in place. The check compares the full state with Python.
Each variable is drawn as a box that holds its value and shows the variable name as a label. It does not have to look like a physical box; the exact look belongs to the visual style spec.

### Code blocks with steps
There is no separate code step-through animation. A code block can have steps. Each step highlights a line and may also give the full state of the variables, shown with the same boxes as the variable boxes animation. A step without variables is plain line highlighting. Printed output is not shown. The check compares the written variables with Python. How a step names its line belongs to the slide format spec.
A code block has one of two modes: highlight or reveal. In reveal mode a step shows its line and all earlier ones.

### List diagram
A row of cells with their indexes. Each step states the full contents of the list. A step may also mark one or more cells by index, and may mark a range of cells (a slice). Cells added or removed appear and disappear. The check compares the written contents with Python, and checks that marked indexes and ranges exist.

Items may be lists (nested lists), drawn as cells inside cells.

Marks are index expressions written as in Python ([1], [0:2], [0][1]); the check evaluates them.
List items may be numbers, strings, True or False, None, tuples and lists. A dictionary or any other value is an error in the list diagram. (Variable boxes still accept any value.)
