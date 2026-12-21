# Slide format
Status: approved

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

A body can hold:
- plain paragraphs: any number, written in standard Markdown and shown as normal body text. They have no steps. (The first paragraph after the title is still the description.)
- lists, written in standard Markdown: unordered with "- item" and ordered with "1. item". Words can be bold with **word** or italic with *word*. An ordered list is always numbered from 1, whatever number the first item has in the Markdown (Status: approved). A list item may contain one sub-list (two levels at most; a deeper one is an error). A sub-list is drawn like its parent list: under a numbered list the sub-items are numbered, under a bullet list they have bullets, even if written the other way. In the reveal, each sub-item takes its own click, right after its parent.
- row of cards: each card has values inside, and optionally a name under it and a smaller code name below
- code lines, large and centered, with the normal Python syntax colors and no line numbers
- code block with line numbers and Python syntax colors
- output block: what a program prints, shown in a plain box with no colors (see Output blocks)
- big centered text (it must be marked, since the first paragraph is the description)
- highlighted question line: large text with a code part in a highlight color
- analogies, drawn by animations from the catalog. They are optional and never required to explain a topic. The catalog is in animation-catalog.md.

A slide can have steps: one slide whose body changes with each click, instead of several slides. Only two things have steps:
- Lists: every list (unordered or ordered) is revealed item by item, one click per item. There is no way to show a list all at once.
- Code: one feature with two modes, chosen per code block: highlight (all lines visible, one lit at a time) or reveal (lines hidden until their click). Without steps, a code block is shown whole.
Other blocks have no steps; the animations in the catalog have their own (see animation-catalog.md).

When a slide has several blocks with steps (lists, code with steps, animations), clicks run top to bottom: each block finishes all its steps before the next one starts.

## Inline formatting (Status: approved)
Text in paragraphs, list items and table cells allows only bold (**word**), italics (*word*, or _word_) and inline code (`code`). Other inline formatting, such as links, is an error. Decided by the user: italics are allowed, and bold and italic may be combined on the same words (***word***), as in standard Markdown.

## Other Markdown
Only what this spec describes is allowed. Any other Markdown, such as quotes (>), horizontal lines (---) and raw HTML, including HTML comments, is an error.

Because tables are read with remark-gfm, its other extras are errors too (Status: approved): task list items ("- [ ] item"), strikethrough (~~word~~), footnotes, and web addresses written bare in the text (they would become links). Because marked blocks are read with remark-directive, two more things are errors (Status: approved): a line that starts with two colons (::name), and a colon followed directly by a letter or number inside text, such as in 12:30, which would be read as a block name. Write 12\:30 (backslash before the colon) or put a space after the colon.

## Code blocks
A normal code block is a fenced block marked python. A block with no language, or with any other name, is an error. The only other fenced block names are the literal blocks (large, steps, variables, list, dict, stack).

Rules found while building step 3d (Status: approved):
- A python block, and a large block, take no settings after the name (```python numbers is an error). A python block cannot be empty. A large block holds one to three lines.
- Code is colored when the content is built (see ../code/tech-stack.md): each piece of a line keeps one color for the light theme and one for the dark theme.
- A fence written with four spaces of indentation, with no language, is a code block with no language, so it is an error too.

## Code steps
A code block is a standard fenced block. Its steps are written right after it in a fenced block named steps, with the mode as a setting. Each step starts with a line holding the code line number followed by a colon. Optionally, the full state of the variables follows, one name=value pair per line. A blank line separates steps, with the same blank line rules as the variables block.

Example (the mode is highlight or reveal; variables are optional, so a step can be just its line number):
````markdown
```python
total = 0
for n in [1, 2, 3]:
    total = total + n
```
```steps mode=highlight
1:
total=0

2:
total=0
n=1

3:
total=1
n=1
```
````

Steps are optional: without them, all lines are shown normally. There is no separate code step-through animation. Each step highlights a line; in reveal mode a step shows its line and all earlier ones. A step's variables are shown with the same boxes as the variable boxes animation, and a step without variables is plain line highlighting. Printed output is not shown.

A step that names a line that does not exist is an error. A step that does not start with the line number and a colon is an error, and so is a variable line that is not name=value with both parts (Status: approved). A steps block with no step is an error. The variable values of a step follow the same rules as the animations: each must be a valid Python value, and a name cannot be used twice in one step (see animation-catalog.md).
The mode setting is required: a steps block without it, or with any value other than highlight or reveal, is an error.
A steps block must come right after a python block (blank lines between them are allowed). A steps block anywhere else is an error.

## Animations
See animation-catalog.md.

## Images
Images use standard Markdown and are a kind of body content. Image files live in the group's images folder, or in the subject's images folder when shared (see content-structure.md); a deck refers to a file by name. A name found in both folders is an error that names both files:
````markdown
![Uma caixa com um valor](caixa.svg)
````
The text in [ ] is required (alt text), and an image without it is an error. An image file that does not exist is an error.

Allowed formats: PNG, WebP and SVG; any other file type is an error. The image is centered in the body and scaled to fit the free space, keeping its proportions. There are no size or position settings.

Rules added while building (Status: approved):
- An image is a paragraph of its own. An image inside text, a list or a table, or two images in one paragraph, is an error ("Put the image in a paragraph of its own").
- The address is a plain file name. A folder (`/` or `\`) or a web address (`https:`) is an error. The type is checked on the file name, ignoring capital letters.
- A title after the address (`![alt](file.svg "title")`) is an error.
- Checks run in this order: address, type, description, title, then the files. Every error points at the image.
- Small files may be placed inside the page code by the build tool, and larger ones are copied with a hashed name. This is the tool's choice and does not change how a deck is written.
- The free-space scaling is approximated in CSS (largest height 480 px); an exact fit is not done.

## Tables
Tables are standard Markdown tables, read with the remark-gfm add-on:
````markdown
| Símbolo | O que faz | Exemplo |
|---------|-----------|---------|
| +       | soma      | 2 + 3   |
````
(The look of a table belongs to ../design/slides.md.)

## Literal blocks
Large code, code steps and animations are fenced blocks named large, steps, variables, list, dict and stack. Their content is read exactly as written, never as Markdown. If the content itself contains ```, the block uses a longer fence (````).

## Marked blocks
Everything in a slide body that is not standard Markdown uses one style: a marked block with an opening and a closing marker (:::name ... :::), and settings in braces when needed. This covers cards, callouts, big centered text, the highlighted question line and output. A block name that is not in the catalog is an error. Lists, bold, italics, code blocks and images stay standard Markdown.
Block and setting names are in English, without accents. The content stays in Portuguese.

Marked blocks are read with the remark-directive add-on.

Rules for every marked block (Status: approved, decided while building):
- A block with no closing marker is an error that names the block. Without this rule it would silently take in the rest of the deck. The closing marker is a line of colons at least as long as the opening one.
- A setting a block does not have is an error that names the setting and lists the allowed ones. The settings are: type for callout, name and code for card, none for the others.
- A label written in brackets (:::name[label]) is an error: no block uses it.
- A setting written with no value ({name}) counts as not written.

## Cards
A row of cards is a cards block with one card block per card. The settings are name (shown under the card) and code (the smaller code name below it); the card content is the values shown inside it. The outer block uses four colons, the cards three.
Both settings are optional: a card may have a name, a code name, both or neither.
Each line of a card's content is one value, shown as its own item. The lines are read exactly as written, taken from the file, never as Markdown. A line that begins with ::: closes or opens a block, so it cannot be a value.
Blank lines inside a card are skipped, and a card needs at least one value (Status: approved). A card outside a cards block is an error. A cards block needs at least one card and has no upper limit; the layout wraps cards that do not fit in one row. A cards block with no card, or with anything other than cards inside, is an error.
````markdown
::::cards
:::card{name="Números inteiros" code="int(n)"}
1
2
3
4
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
A callout holds one or more paragraphs, with the usual inline formatting. Anything else inside it, such as a list, code block or image, is an error. An empty callout is an error.

## Big text and large code
Two blocks, both centered in the slide body:
- text: big text. Inline code in it (`code`) is drawn in the highlight color, which gives the highlighted question line.
- large: one to three lines of code in large type, colored by the normal Python highlighter, without line numbers.
````markdown
:::text
Qual resultado de `print(x)`?
:::

```large
legume_top = 'Abóbora'
```
````
A slide whose only text is meant to be big must use a text block, because the first paragraph is always the description.
A text block holds one or more paragraphs, with the usual inline formatting. Anything else inside it, such as a list, code block or image, is an error. An empty text block is an error.

## Output blocks
(Status: approved by the user ("Do it already"), chosen over cards named "Saída" and a second python block; found while writing the first deck, which has to show what `print` prints. Built and tested.)

An output block shows what a program prints. It is a marked block named output, with no settings:
````markdown
```python
print("Olá, mundo!")
```

:::output
Olá, mundo!
:::
````
- Its lines are read from the file exactly as written, never as Markdown and never colored (the same way as the values of a card). A `*` or a `#` at the start of a line is just text.
- Blank lines inside the block are kept, because a program can print an empty line. Blank lines right after the opening marker and right before the closing marker are ignored.
- An output block with no line is an error. A line that begins with ::: cannot be part of the output, since it would close or open a block.
- At most 12 lines (Status: draft, set by me from the room under a code block on a 810 px slide; more is an error that says how many lines it has).
- An output block has no steps. It may come after a code block, a list, a paragraph or another block, and any number of output blocks may be in one slide.
- The rules for every marked block apply (closing marker, no unknown settings, no label in brackets). The error for a block name that is not in the catalog lists the blocks: cards, callout, text, output.
- The label "Saída" drawn on the box belongs to the design spec (../design/slides.md).

## Footer
Every slide, including the cover, shows one site-wide text at the bottom left: "DCU Computational University". It is not written in the code or the decks. It comes from the footer value in the site configuration (src/config.json, see ../site/configuration.md), so it can change in one place.

## Cover
Every deck has a cover, always the first slide, generated from the deck's index entry. It is not written in the deck file, which starts at the first content slide. The cover shows the deck title centered, an optional subtitle, the footer text at the bottom left and the authors at the bottom right.

## Parser errors
- Each error says the file, line, column and reason.
- The parser stops at the first error in a file. Other files are still checked.
- There are no warnings: content is either valid or an error.
- Error text is always in English.
- Decks are parsed at build time. When publishing, any error fails the build and nothing is published, so students never see an error.
- While writing decks (dev mode), a deck with an error does not open. An error screen shows the file, line, column and reason, with a link back to the homepage. Other decks still work. (Status: draft) Only the error of a single deck is kept this way: a deck with a parser error, or whose file listed in the index is missing. A problem in an index or a folder (invalid JSON, a duplicate id, a folder not listed) still stops `npm run dev`, because the site cannot be drawn without them. The error screen is in English, like the messages. Inside the content, the broken deck has no slides and carries `error` (file, and line and column when the problem is inside the text). The link back goes to `./` until the homepage exists.
