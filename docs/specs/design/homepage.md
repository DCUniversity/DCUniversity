# Homepage design
Status: approved

What the homepage shows and how it looks. Colors are in theme.md. More than one subject is planned (Math later). The homepage does not list everything at once.

## Opening
The site opens on the subject and group the student last had open (saved in the browser). On a first visit it opens on the first subject and its first group.

## Screens
- **Subject screen:** a top bar, a left panel and a path, described below. It is the only homepage screen for now.
- A welcome screen for choosing a subject comes later (see below).

## Fonts
| Font | Used on the homepage for |
|---|---|
| Open Sans | tabs, theme button, level names and percentages, group names, group title, deck names |
| JetBrains Mono | deck numbers in markers, footer |

## Subject screen

### Top bar
One tab per subject, the current one marked in the accent color. The settings button (gear) and the theme button are at the right, in that order. The settings panel is in ../site/interactions.md (Status: draft).

### Left panel
- Only on the subject screen. Fixed, and shows only the chosen subject.
- All levels of the subject (e.g. Básico, Intermediário) are stacked. Each level has its name, a percentage and a progress bar.
- Under each level are its groups only (e.g. Variáveis), never decks.
- The chosen group is highlighted: accent color, a bar on its left and a surface background.
- Each group shows its percentage. At 100% a check mark replaces the percentage. A level always shows its percentage, even at 100%.

### Path
- Shows the decks of the group chosen in the left panel, from top to bottom, under the group name.
- The decks are in one straight, centered column. No zigzag, and no lines connecting them.
- Each deck is a round marker with its name below.
- A done deck has an accent-filled marker with a check mark. Other markers show the deck's number in the group. The first deck not done has an accent outline. A locked deck (see ../site/interactions.md, Deck lock; Status: draft) has a dimmed marker with a lock icon instead of the number and is not a link.
- Clicking a deck opens it.

### Footer
The site name at the bottom left, under a line across the page.

## Sizes
In pixels. Text is 16 unless listed. (Chosen)

| Element | Size |
|---|---|
| Top bar | 58 high; "DCU" in bold at the left, before the tabs; a 4 underline on the current tab |
| Left panel | 270 wide, padding 16 |
| Level name | 14, bold, capitals |
| Progress bar | 6 high |
| Group row | padding 8 top and bottom, 10 at the sides; a 4 bar on the left when chosen |
| Group title | 28 |
| Deck marker | 74 wide, 4 border, number 26 |
| Between decks | 28 |
| Footer | 13 |

## Progress
- A deck is done once its last slide has been reached, however the student got there. It stays done after a restart and when slides are added to it.
- A percentage is the number of slides seen divided by the total number of slides, counted over the group or over the level.
- All slides of a done deck count as seen, including skipped and newly added ones. A group whose decks are all done is therefore at 100%.

Details (Status: draft, step 6a): a percentage is rounded down, so 100 always means everything was seen (99.5 shows as 99). Slides seen past the end of a deck that got shorter are not counted. A deck with no slides counts nothing, and a percentage over no slides is 0. The deck to do next (the one with the accent outline) is the first deck of the group that is not done; when every deck is done, none has the outline.

## Phone in portrait (Status: draft, decided with the user in step 7)
- The homepage must be usable on a vertical phone, for navigating to a deck: no horizontal scroll, and every group and deck reachable. Below a narrow width (to be set when building, about 700 px) the left panel stops being a 270 px column and goes above the path, stacked: top bar, levels and groups, then the path of decks, then the footer. Sizes in the table above stay the same.
- Slides stay landscape. On a portrait screen the slide is shown small (the 16:9 stage scaled to fit) with a hint to turn the phone ("Gire o celular para ler melhor os slides"). The slide layouts are not redesigned for portrait; that would be its own later task with its own spec.
- Tested in a real browser at 390×844 (homepage) in step 7.

## Later, not in the MVP
- A welcome screen where the student chooses a subject, with no left panel, showing insights about how the student is doing.
