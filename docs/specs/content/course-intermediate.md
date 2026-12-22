# Course: Intermediário level
Status: draft (started 2026-12-21, decided with the user one topic at a time)

The second level of the Python subject. Shared rules (audience, projects, exercise documents) are in course-design.md; the first level is in course-basic.md.

## Decided
- **Two parts: general intermediate Python, and APIs** (the user). The level is a long one: it has the general intermediate part and the APIs part (the user said "a longer one" after a first, shorter plan with only the topics the APIs use).
  - Part A: general intermediate Python. It teaches what course-basic.md left to this level (see the list below), so the promises made there are kept.
  - Part B: APIs. The student both uses and builds them (chosen by the user over only using APIs and over only building them): first using APIs from Python (calling a web API and working with the JSON answer), then building a small API in Python.
  - Final project of the level: a small API and a program that calls it.

- **The tools the APIs need come right before the APIs** (the user). Between Part A and Part B there is a block of groups with the tools the API groups use, in this first guess to be confirmed: modules and imports (with `pip install`), default and keyword arguments, nested data (dictionaries of lists, lists of dictionaries, JSON-shaped data), and `try`/`except`. They are placed there, and not at the start of the level, so the student meets them just before they are used.

- **Part A also teaches classes and objects, and files** (the user, from a list that also had comprehensions with sets, `enumerate` and `zip`, and testing with debugging; those two were not chosen, so they stay out of this level for now).

## Carried over from Básico (course-basic.md left these to this level)
Imports of modules (`math`, `random`), `try`/`except`, tuples, dictionaries of lists or of dictionaries, default values for parameters, keyword arguments, `*args`, `lambda`, recursion, docstrings, and the built-ins `sum`, `min` and `max`.
- Placed in the API tools block (decided above): imports, default and keyword arguments, nested data, `try`/`except`.
- Left for Part A (general intermediate): tuples, `*args`, `lambda`, recursion, docstrings, `sum`/`min`/`max`, plus classes and objects and files (decided above).

## Not decided yet
- The order of the topics inside Part A, and where files and classes go relative to the others (the next topic I would bring, with a comparison).
- The exact groups and decks of Part A, of the API tools block and of Part B, and their order.
- How the student uses a web API without depending on someone else's server: the API to use (a public one, or the one built in Part B) and what happens when it goes offline.
- The library for calling APIs (for example `requests` or the standard library) and the framework for building one (for example Flask or FastAPI). Each needs a comparison with the user before any lesson is written (see CLAUDE.md, how to discuss and decide). The course does not teach installing Python (course-design.md); whether it teaches `pip install` is open.
- The guided project: it is a cash machine in Básico. Whether the Intermediário level continues it (for example as an API for the accounts) is open (see the note in course-basic.md).
- The mini-projects of the level.
