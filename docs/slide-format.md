# Slide format
Status: approved (open notes remain: see the end of each section and the roadmap)

## Slides in a deck
A deck file is a sequence of slides. Each slide starts with a level 1 heading (#), which is the slide title. A slide with no title is an error. Everything up to the next level 1 heading belongs to that slide. The deck title is not written in the file; it comes only from the index.

Headings of level 2 and below (##, ###) are not allowed inside a slide; they are an error. A slide that needs one should be split.
Nothing may come before the first heading: the first non-empty line of a deck file must be a level 1 heading, otherwise it is an error.

## Slide layouts
The cover is generated (see Cover). Deck file slides use one of:
- Section title: a slide with only a title and nothing else. It is drawn as a big left-aligned title.
- Normal slide: a title, then an optional description (the first paragraph after the title), then an optional body. An empty body is allowed, e.g. a title and a description only.
No marker is needed to tell them apart.

The description is always the first paragraph after the title. Anything after it is the body.

A body can hold (from the sample deck; syntax for each is not designed yet):
- lists, written in standard Markdown: unordered with "- item" and ordered with "1. item". Words can be bold with **word**. A list item may contain one sub-list (two levels at most; a deeper one is an error). In the reveal, each sub-item takes its own click, right after its parent.
- row of cards: each card has values inside, a name under it and a smaller code name below
- code lines, large and centered, with variable names in a highlight color and no line numbers
- code block with line numbers and Python syntax colors
- big centered text (it must be marked, since the first paragraph is the description)
- highlighted question line: large text with a code part in a highlight color
- analogies, drawn by animations from the catalog. They are optional and never required to explain a topic. The first one is the variable box (see data-structures.md).

A slide can have steps: one slide whose body changes with each click, instead of several slides. Only two things have steps:
- Lists: every list (unordered or ordered) is revealed item by item, one click per item. There is no way to show a list all at once.
- Code: one feature with two modes, chosen per code block: highlight (all lines visible, one lit at a time) or reveal (lines hidden until their click). Without steps, a code block is shown whole.
Other blocks have no steps; the animations in the catalog have their own (see data-structures.md).

## Code steps
A code block is a standard fenced block. Its steps are written right after it in a marked block called steps, with the mode as a setting. Each line of the block is one step: the code line number, then, optionally, the full state of the variables after it.

Example (the mode is highlight or reveal; variables are optional, so a step can be just a line number):
````markdown
```python
total = 0
for n in [1, 2, 3]:
    total = total + n
```
:::steps{mode="highlight"}
1: total=0
2: total=0 n=1
3: total=1 n=1
:::
````

A step that names a line that does not exist is an error.

## Animations
An animation is a marked block whose lines are its steps, one line per click. Each line gives the full state, with values written as in Python.

variables: each line lists name=value pairs.
````markdown
:::variables
a=2
a=2 b='oi'
a=5 b='oi'
:::
````

list: each line starts with the list name, then the full list, then optionally mark= with an index expression written exactly as in Python: [1], [0:2], or [0][1] for a nested list.
````markdown
:::list
nomes=['ana', 'bia']
nomes=['ana', 'bia', 'caio'] mark=[1]
nomes=['ana', 'bia', 'caio'] mark=[0:2]
m=[[1, 2], [3, 4]] mark=[0][1]
:::
````
Items of a list may themselves be lists, e.g. m=[[1, 2], [3, 4]]. Other allowed items: numbers, strings, True, False, None and tuples. Anything else is an error.
A value that is not valid Python, or a mark outside the list, is an error. The check against Python is in data-structures.md.

## Images
Images use standard Markdown and are a kind of body content. Image files live in an images folder inside each subject, and are shared by all its decks; a deck refers to a file by name:
````markdown
![Uma caixa com um valor](caixa.svg)
````
The text in [ ] is required (alt text), and an image without it is an error. An image file that does not exist is an error.

Allowed formats: PNG, WebP and SVG; any other file type is an error. The image is centered in the body and scaled to fit the free space, keeping its proportions. There are no size or position settings.

## Tables
Tables are standard Markdown tables, read with the remark-gfm add-on:
````markdown
| Símbolo | O que faz | Exemplo |
|---------|-----------|---------|
| +       | soma      | 2 + 3   |
````
(The look of a table belongs to the visual style spec.)

## Marked blocks
Everything in a slide body that is not standard Markdown uses one style: a marked block with an opening and a closing marker (:::name ... :::), and settings in braces when needed. This covers cards, callouts, animations, big centered text, the highlighted question line and large centered code lines. A block name that is not in the catalog is an error. Lists, bold, code blocks and images stay standard Markdown.
Block and setting names are in English, without accents. The content stays in Portuguese.

Marked blocks are read with the remark-directive add-on.

## Cards
A row of cards is a cards block with one card block per card. The settings are name (shown under the card) and code (the smaller code name below it); the card content is the values shown inside it. The outer block uses four colons, the cards three.
````markdown
::::cards
:::card{name="Números inteiros" code="int(n)"}
1 2 3 4
:::
::::
````

## Callouts
A callout is a block with a type:
````markdown
:::callout{type="tip"}
Texto.
:::
````
Types and the label shown: tip (Dica), warning (Atenção), mistake (Erro comum), note (Nota). Any other type is an error.

## Big text and large code
Two blocks, both centered in the slide body:
- text: big text. Inline code in it (`code`) is drawn in the highlight color, which gives the highlighted question line.
- code: one to three lines of code in large type, colored by the normal Python highlighter, without line numbers.
````markdown
:::text
Qual resultado de `print(x)`?
:::

:::code
legume_top = 'Abóbora'
:::
````
A slide whose only text is meant to be big must use a text block, because the first paragraph is always the description.

## Footer
Every slide, including the cover, shows one site-wide text at the bottom left: "DCU Computational University". It is not written in the code or the decks. It comes from the footer value in the site configuration (src/config.json, see data-structures.md), so it can change in one place.

## Cover
Every deck has a cover, always the first slide, generated from the deck's index entry. It is not written in the deck file, which starts at the first content slide. The cover shows the deck title centered, an optional subtitle, the footer text at the bottom left and the authors at the bottom right.

## Parser errors
- Each error says the file, line, column and reason.
- The parser stops at the first error in a file. Other files are still checked.
- There are no warnings: content is either valid or an error.
- Error text is always in English.
- Decks are parsed at build time. When publishing, any error fails the build and nothing is published, so students never see an error.
- While writing decks (dev mode), a deck with an error does not open. An error screen shows the file, line, column and reason, with a link back to the homepage. Other decks still work.
