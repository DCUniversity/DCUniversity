# Site configuration
Status: approved

Values that may change live in one file, src/config.json. Names are in English, values in Portuguese.
```json
{ "siteName": "DCU Computational University",
  "footer": "DCU Computational University",
  "homepageText": "...",
  "language": "pt-BR" }
```
siteName: homepage heading and browser tab. footer: text at the bottom left of every slide. homepageText: short text on the homepage. language: language of the site's own text for students (parser errors are always in English). Tests must fail when a value is missing. Other values may be added later through this spec.

## Decision (Status: approved)
Until there is a welcome screen, homepageText holds the placeholder "Bem vindo à DCU, usuário". It is only there so the config has no empty value; it is not shown anywhere yet.

## Open questions
- The homepage has no heading and no place for homepageText while there is no welcome screen. Keep, change or remove these?
