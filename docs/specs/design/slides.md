# Slide design
Status: approved

How a slide looks. Colors, light and dark, and the meaning of the sources (PDF, GitHub, Chosen) are in theme.md.

## Slide size
A slide is drawn at a fixed 1440×810 (16:9) and scaled as a whole to fit the window. All sizes below are pixels on that slide. (PDF)

Scaling is done in CSS only, with no code: `transform: scale(min(100vw / 1440px, 100vh / 810px))`. Dividing a length by a length is a newer CSS feature. Checked in Edge 159 (windows of 1440×810 and 720×500) and approved by the user. jsdom does no layout, so the browser tests of step 7 check the result.

The slide always keeps the 16:9 proportion, at every window size, even when it has to be scaled down a lot (for example a phone in portrait). `@media` rules are used for smaller or bigger screens only where scaling alone is not enough (Status: approved, decided by the user). Phones are designed in a later step.

## Fonts
| Font | Used on slides for |
|---|---|
| Open Sans | titles (bold), description, paragraphs, lists, big text, card values, callouts, tables |
| JetBrains Mono, ligatures on | footer, authors, card names and code names, list indexes, and all code: blocks, large code, inline code, and values and names in animations |

## Text sizes
| Text | Size | Source |
|---|---|---|
| Cover and section title | 92, bold | PDF |
| Cover subtitle | 40, body color | Chosen |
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
| Slide title | baseline 120 from the top (its box starts 76 from the top, line height 48) | PDF, box checked by eye |
| Description | first baseline 162 | PDF |
| Lists | start about 267 from the top, text at x=142, items about 56 apart | PDF |
| Cards | top at 284 | PDF |
| Footer | bottom left, baseline 735 (its box ends 63 from the bottom) | PDF, box checked by eye |
| Authors | bottom right, 83 to 90 from the edge (90 from the right edge, box ends 63 from the bottom) | PDF, box checked by eye |
| Cover title | centered, baseline about 441 | PDF |
| Cover subtitle | centered under the title, its box starts 470 from the top | Chosen |
| Section title | left margin, baseline about 441 (its box starts 335 from the top, line height 110) | PDF, box checked by eye |
| Big text and large code | centered around y=400 | PDF |

Code blocks, tables, callouts and animations sit in the body area, below the description, between the left and right margins.

## Spacing
All chosen.

| Element | Spacing |
|---|---|
| Description and paragraphs | one block starting 141 from the top, at the left margin; 20 between the description and the first paragraph, and between paragraphs |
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
- Their top is 284 from the top when they come right after a one-line description: drawn as 110 below the description (Status: approved, approximation of the PDF position). (PDF)
- 243×243, corner radius 8, about 101 apart. (PDF)
- Surface background with a 6 px accent line on the bottom edge. Values in big text color. (Chosen)
- The values of a card sit side by side, centered, and continue on the next line when they do not fit the card width (24 px between values, 20 px side padding). (Chosen by the user; Status: approved)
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

### Output blocks
(Status: approved by the user ("Do it already") as a new block; the look is my proposal, built as written, to be checked by eye.)
- Placement (Status: draft, 2026-12-21, chosen by the user after the overflow scan found 13 decks with a code block and its output stacked taller than the slide): an output block that comes right after a code block (or a large code block) sits to the right of that code, 60 from it, with its top level with the top of the code. When the two do not fit side by side in the width of the body, the output goes below the code, 20 below it, as before. An output block anywhere else stays in the body, below what comes before it, 20 below it. Found by the scan: the earlier rule (always below) overflowed whenever code plus output lines (40 px each, plus about 80 for the output's label and padding) were more than about 9.
- A box with the surface background and a corner radius of 8, in the body area. It is not wider than the code above it needs to be: it is as wide as its longest line plus 26 px of padding at each side, and at least 340 px.
- The text is in the code font, size 28, line height 40 (as in code blocks), in the body color, with no syntax colors and no line numbers. Lines are kept as written, with the spaces, and a line that is too long for the slide wraps.
- The label "Saída" is drawn at the top left of the box, in the code font, size 20, in the accent color (as the card name is), on its own line above the text, with 8 px between the label and the first line. The label is drawn by the engine; it is not written in the deck.
- An empty line in the output is drawn as an empty line of the same height.

### Values in animations
(Status: draft, step 5a)
- A value is drawn as it was written in the deck (its source text, quotes and all), in the code font. Nothing is calculated or normalized.
- In a list cell, a dictionary or a set is drawn as that text in one cell; the cell grows wider when the text needs it. (Chosen by the user from three mockups.)
- In a variable box, a long value shrinks so it stays inside the box: size 36 up to 7 characters, 28 up to 12, 22 up to 20, and 18 beyond that, with the text breaking where it must. (Chosen as a starting point; to be checked by eye.)
- A step that has not been reached shows nothing of the animation. Without a step (a slide shown whole), the animation shows its last state.

Code with variable boxes, details (Status: draft, step 5e, decided by me after the user said "you can settle everything"): the boxes of the current step are in a row to the right of the code, top aligned with it, 120 from the code and 30 from each other, and wrap to a new row when they do not fit. If any step of the block has variables, the code keeps its place at every step, including the ones with no boxes. Before the first step, and when the block is shown with no step, no boxes are drawn. Known limit: a lot of variables or very wide code can push the boxes below the footer; there is no shrinking rule for this yet.

### Motion
(Status: draft, step 5f, decided by me after the user said "you can settle everything"; the library is Motion, see ../code/tech-stack.md.)
- A thing that is added (a variable box, a list cell, a dictionary cell, a stack frame) fades in over 0.25 s, from 92% of its size.
- A thing that was already there slides to its new place over 0.3 s when others come or go (position only, it is not stretched). A call stack that gets too tall shrinks with a 0.3 s CSS transition.
- A changed value updates in place, with no animation. A thing that is removed disappears at once (no fade out: keeping it on the page during a fade made the tests and the layout harder, and the user did not ask for it).
- Reduced motion: when the computer is set to reduce motion, the sliding and the scaling are turned off (Motion's own "user" setting); only the fade remains.
- Slides appear whole when opened: the first click shows the first state, and going back shows a slide whole, with its things fading in.

### Variable boxes
A 243×247 cardboard box: fill #caa267, 6 px edge #9f7a4a, tape #dbd3a4 coming down from the top (33×76). The value is centered on it in #24292e, size 36, and the name is below. The box colors are the same in both themes. (PDF; value size chosen)

Beside code, shrinking (Status: draft, 2026-12-21, chosen by the user after the overflow scan found boxes wrapping off the bottom of the slide): the boxes beside a code block stay in one row, with 30 between them. When the row at full size (count × 243 + 30 between) is wider than the space beside the code (the body width minus the code and the 120 gap), the whole row is scaled down from its top left so it fits exactly, to at most 40% smaller (a scale of 0.6 at the least). The count used is the largest number of boxes at any step of the block, so the boxes keep one size from step to step. The names and values scale with the boxes. When even 0.6 is not enough, the row overflows and the overflow check reports the slide, so the deck is edited.

### List diagram
(Chosen)
- The list name, then a centered row of cells 96×96 (wider if the value needs it), 6 apart, corner radius 8, surface background, 4 px line border.
- The index is below each cell, size 20.
- A marked cell has an accent border.
- A nested list is drawn as smaller cells (60×60) inside its cell.

List diagram, details (Status: draft, step 5b):
- The name is in the accent color, size 30, in the code font. The value in a cell is its text as written, size 32 (24 inside a nested cell).
- Every nested cell has its own index below it (size 14), so a mark such as [0][1] can be read. All nested levels use the same 60×60 cells.
- A mark that goes inside a dictionary or a set (drawn as text) marks that whole cell. A slice marks each cell it covers.
- An empty list or tuple inside a cell is drawn as its text, [] or (). The row is 60 below the text above it, as the variable boxes are.

### Dictionary
The name, then two centered columns of cells 220 wide, 6 apart, surface background, corner radius 8. A marked row has a 4 px accent border on both cells. (Chosen)

Dictionary, details (Status: draft, step 5c):
- Keys are drawn as the text written in the deck (a tuple key too). A value that is a list or tuple is drawn as nested cells with their indexes, as in the list diagram; a dictionary or a set as text. A value is size 32 in the code font. The name is drawn as in the list diagram (accent color, size 30, 30 above the table).
- The cells are in a grid, so all the key cells are as wide as the widest one (at least 220), and the same for the value cells. A cell that is not marked has a transparent 4 px border, so marking a row does not move anything.
- A mark that is a key marks both cells of that row. A mark that goes inside a list marks only that nested cell (or the cells of a slice). A mark that goes inside a dictionary value (drawn as text) marks the value cell only.

Call stack, details (Status: draft, step 5d):
- The frames are drawn from the newest (top) to the oldest. The function's name is in the function color (theme.md: #6f42c1 light, #b392f0 dark), bold, size 28, with no colon, then one `name = value` line per variable, size 28, line height 42, the value as written in the deck.
- The pile starts 60 below the text above it (at y=201) and may use 510 of height, down to just above the footer. When the frames are taller than that, the whole pile is scaled down from its top center so it fits exactly (asked by the user: "if another one stacks on top, the whole stack gets smaller"). Four frames with one variable each fit at full size; each frame after that shrinks the pile a little more. There is no smallest size. (Status: draft, the numbers were chosen from a screenshot of six frames.)

### Call stack
Frames 520 wide, centered and piled, newest on top, 8 apart, surface background, 4 px line border, corner radius 8. The function name is in the function color. Variables are `name = value` text lines, size 28. The top frame has an accent border. (Chosen)

### End screen
What the buttons do is in ../site/interactions.md. (Status: draft, replaces the earlier "Fim" with two card buttons; chosen by the user from six ideas)
- Left column, from x=83: the deck title (Open Sans bold, size 60 on a 72 line, accent color, top 100; bigger than a slide title (40) and smaller than the first try (80), as asked by the user), under it the line "Você viu o que fica deste tópico:" (size 30, top 192), then a list of what the deck covered, each line with an accent check mark (size 29 on a 38 line, check 28, 18 apart, starting at top 270; between normal text (24) and the first try (34)).
- There is no progress bar on this screen (chosen by the user).
- Right column, 400 wide from x=960, top 270, four buttons 20 apart: "Próximo: <next deck's title>" (filled accent, white text), "Baixar exercícios" (accent outline), "Recomeçar" (accent outline), "Voltar ao início" (text only, underlined). All size 30, corner radius 12. Pointing hand only over them. On hover (Status: draft, asked by the user): the colors invert, nothing else (no movement, no shadow): the filled button becomes outlined, and the outlined and text buttons become filled; the change is immediate, with no fade (a 0.15 s fade was tried and the user saw it glitch). (The user asked for this simple effect instead of a lift with a shadow.) A keyboard focus shows a 3 px accent ring.
- "Baixar exercícios" (Status: draft) is a link that looks like the other outline buttons and downloads the PDF of the deck's exercises (see ../content/exercises-pdf.md). When the next deck does not exist (last deck of the group), the first button is left out.
- The footer is shown as on every slide.

### Control icons
(Chosen)
- One shared bar at the bottom right, holding theme, home, back and forward, in that order. About 40 from the right edge, top at 696 (bottom edge at 760).
- The bar has corner radius 12 and padding 6 top and bottom, 8 at the sides.
- Each icon is size 28 in a 52×52 area, 8 apart, in the body text color. (Status: draft, made smaller at the user's request: the first try was 36 in 68×68, bar top 680, radius 14, padding 10, gap 10.)
- Hover (Status: draft, asked by the user): the same simple effect as the end screen buttons: the button's area fills with the body color and the icon takes the background color, immediately, with no fade, movement or shadow.
- The bar's background is partly transparent (16% of #545454 in light, 16% of #e1e4e8 in dark) and blurs what is behind it by 10, so the authors on the cover do not show through the icons.

- Icon set (Status: draft, chosen by the user): Lucide, see ../code/tech-stack.md. The icons are sun/moon (theme), house (home), arrow-left (back) and arrow-right (forward).

- The theme button shows where a click goes (Status: draft, chosen by the user): the moon while the theme is light, the sun while it is dark.
