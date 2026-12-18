# Site configuration
Status: approved

Values that may change live in one file, src/config.json. Names are in English, values in Portuguese.
```json
{ "siteName": "DCU Computational University",
  "shortName": "DCU",
  "footer": "DCU Computational University",
  "homepageText": "...",
  "language": "pt-BR" }
```
siteName: browser tab (it was "homepage heading and browser tab"; see the decision at step 6 below). shortName: the name in the homepage top bar. footer: text at the bottom left of every slide. homepageText: short text on the homepage. language: language of the site's own text for students (parser errors are always in English). Tests must fail when a value is missing. Other values may be added later through this spec.

## Decision (Status: approved)
Until there is a welcome screen, homepageText holds the placeholder "Bem vindo à DCU, usuário". It is only there so the config has no empty value; it is not shown anywhere yet.

## Decision at step 6 (Status: draft, chosen by the user from three options)
- A new value, shortName ("DCU"), is the bold name at the left of the homepage top bar. It is in the config, not in the code, like every text students see. The tests check it is not empty, like the others.
- homepageText stays as it is, unused, until the welcome screen exists (see ../design/homepage.md, Later).
- siteName is the title of the browser tab. The homepage has no separate heading: the title of the chosen group is its main heading.
