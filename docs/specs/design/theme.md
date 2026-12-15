# Theme
Status: approved

Colors, fonts and light/dark, shared by every screen. Based on the sample deck docs/references/python-slides.pdf (light look) and on the GitHub Light and GitHub Dark themes.

Sources used in the design specs:
- **PDF**: measured from the sample PDF.
- **GitHub**: read from the Shiki theme files github-light and github-dark.
- **Chosen**: picked by eye and approved.

## Themes
- Two themes, light and dark. Dark is not an inversion of light: the accent is teal in light and pink in dark.
- Light is the fallback when neither the student nor the computer has chosen.
- How the theme is chosen and switched is in ../site/interactions.md.

Shapes are flat, with no shadows. (PDF)

## Fonts
The site uses two font families. Where each is used is in slides.md and homepage.md.
- Open Sans, for text. (PDF)
- JetBrains Mono, ligatures on, for code and small labels. It also replaces the Fira Sans used in the PDF. (Chosen)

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
