# Slide format
Status: draft, discussion in progress

## Parser errors
- Each error says the file, line, column and reason.
- The parser stops at the first error in a file. Other files are still checked.
- There are no warnings: content is either valid or an error.
- Errors should be shown in the user's preferred language. For now, all error text is in Portuguese.
- How the preferred language is chosen is not decided.
- Decks are parsed at build time. When publishing, any error fails the build and nothing is published, so students never see an error.
- While writing decks (dev mode), a deck with an error does not open. An error screen shows the file, line, column and reason, with a link back to the homepage. Other decks still work.
