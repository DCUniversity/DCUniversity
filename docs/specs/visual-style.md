# Visual style
Status: approved

Based on the sample deck docs/references/python-slides.pdf (light look) and on the GitHub Light and GitHub Dark themes.

Sources used in this spec:
- **PDF**: measured from the sample PDF.
- **GitHub**: read from the Shiki theme files github-light and github-dark.
- **Chosen**: picked by eye and approved.

## Themes
- Two themes, light and dark. Dark is not an inversion of light: the accent is teal in light and pink in dark.
- The default is light (defaultTheme in src/config.json).
- Students can switch themes during a presentation, without leaving the slide. The control belongs to the interactions spec.

## Slide size
A slide is drawn at a fixed 1440×810 (16:9) and scaled as a whole to fit the window. All sizes below are pixels on that slide. (PDF)

Shapes are flat, with no shadows. (PDF)

## Fonts
| Font | Used for |
|---|---|
| Open Sans | titles (bold), description, paragraphs, lists, big text, card values, callouts, tables |
| JetBrains Mono, ligatures on | footer, authors, card names and code names, list indexes, and all code: blocks, large code, inline code, and values and names in animations |

Open Sans comes from the PDF. JetBrains Mono is chosen; it also replaces the Fira Sans used in the PDF.

## Colors
| Role | Light | Dark | Source (light / dark) |
|---|---|---|---|
| Background | #ffffff | #24292e | PDF / GitHub |
| Accent (titles, inline code, card names) | #00687a | #f97583 | PDF / GitHub |
| Body text | #545454 | #d1d5da | PDF / GitHub |
| Big text | #545454 | #e1e4e8 | PDF / GitHub |
| Footer | #00357a | #79b8ff | PDF / GitHub |
| Surface (cards, callouts, cells, frames) | #f3f5f6 | #2f363d | Chosen |
| Lines (tables, cell and frame borders) | #d8dee4 | #444d56 | Chosen / GitHub |
| Lit code line | #fff5b1 | #3a3f2e | Chosen |
| Line numbers and list indexes | #aab0b6 | #586069 | Chosen |

### Code colors (GitHub)
| Token | Light | Dark |
|---|---|---|
| Plain text | #24292e | #e1e4e8 |
| Keyword | #d73a49 | #f97583 |
| String | #032f62 | #9ecbff |
| Number and constant | #005cc5 | #79b8ff |
| Function name | #6f42c1 | #b392f0 |
| Comment | #6a737d | #6a737d |

Other tokens follow the theme. Only the background, line numbers and lit line are set by this spec.

## Text sizes
| Text | Size | Source |
|---|---|---|
| Cover and section title | 92, bold | PDF |
| Slide title | 40, bold | PDF |
| Big text, large code, card values | 40 | PDF (large code: chosen) |
| Variable name under a box | 30 | PDF |
| Code block | 28, line height 40 | Chosen (estimated from pictures in the PDF) |
| Description, paragraphs, lists, callouts, tables | 24, line height 33 | PDF (callouts, tables: chosen) |
| Card name | 24 | PDF |
| Footer and authors | 21 | PDF |
| Card code name | 20 | PDF |

## Layout
| Item | Position | Source |
|---|---|---|
| Left margin | 83 | PDF |
| Slide title | baseline 120 from the top | PDF |
| Description | first baseline 162 | PDF |
| Lists | start about 267 from the top, text at x=142, items about 56 apart | PDF |
| Cards | top at 284 | PDF |
| Footer | bottom left, baseline 735 | PDF |
| Authors | bottom right, 83 to 90 from the edge | PDF |
| Cover title | centered, baseline about 441 | PDF |
| Section title | left margin, baseline about 441 | PDF |
| Big text and large code | centered around y=400 | PDF |

Code blocks, tables, callouts and animations sit in the body area, below the description, between the left and right margins.

## Spacing
All chosen.

| Element | Spacing |
|---|---|
| Cards | 14 between card and name |
| Callouts | padding 10 top and bottom, 26 at the sides; 18 between callouts |
| Tables | cell padding 14 top and bottom, 48 at the sides |
| Code blocks | line number column 52 wide; line padding 14 at the sides; 120 between code and variable boxes |
| Variable boxes | 20 above and below the name; 100 between boxes, 30 when beside code |
| List diagram | 30 between name and cells; 56 between lists; 12 padding at the sides of cells; value size 32 |
| Dictionary | cell padding 16; value size 32; 30 between name and columns |
| Call stack | frame padding 14 top and bottom, 26 at the sides; line height 42 |

## Elements

### Cards
- 243×243, corner radius 8, about 101 apart. (PDF)
- Surface background with a 6 px accent line on the bottom edge. Values in big text color. (Chosen)
- Name under the card in the accent color, code name below it in big text color, both centered on the card. A name may be wider than its card.

### Callouts
An 8 px bar on the left in the type color, surface background, corner radius 8. The label is bold in the type color; the text is body text. (Chosen)

| Type | Light | Dark |
|---|---|---|
| tip | #00687a | #85e89d |
| warning | #9a6700 | #ffab70 |
| mistake | #cf222e | #f97583 |
| note | #00357a | #79b8ff |

### Tables
Centered, no outer border. A 2 px line under each row; the header is in the accent color with an accent line under it. Cells are left-aligned. (Chosen)

### Code blocks
No background of their own. Line numbers on the left. The lit line has the lit line color behind it, with corner radius 6. When a step has variables, their boxes sit to the right of the code. (Chosen)

### Variable boxes
A 243×247 cardboard box: fill #caa267, 6 px edge #9f7a4a, tape #dbd3a4 coming down from the top (33×76). The value is centered on it in #24292e, size 36, and the name is below. The box colors are the same in both themes. (PDF; value size chosen)

### List diagram
(Chosen)
- The list name, then a centered row of cells 96×96 (wider if the value needs it), 6 apart, corner radius 8, surface background, 4 px line border.
- The index is below each cell, size 20.
- A marked cell has an accent border.
- A nested list is drawn as smaller cells (60×60) inside its cell.

### Dictionary
The name, then two centered columns of cells 220 wide, 6 apart, surface background, corner radius 8. A marked row has a 4 px accent border on both cells. (Chosen)

### Call stack
Frames 520 wide, centered and piled, newest on top, 8 apart, surface background, 4 px line border, corner radius 8. The function name is in the function color. Variables are `name = value` text lines, size 28. The top frame has an accent border. (Chosen)
