# Course: Intermediário level
Status: draft (started 2026-12-21, decided with the user one topic at a time)

The second level of the Python subject. Shared rules (audience, projects, exercise documents) are in course-design.md; the first level is in course-basic.md.

## Decided
- **APIs are the main topic of the level, and everything is taught around them, step by step** (the user, 2026-12-22). This replaces the earlier plan of a general intermediate part followed by an APIs part: a topic is in this level only if the API lessons use it.
- **The student both uses and builds APIs** (the user, over only using and only building): first using a web API from Python and working with the JSON answer, then building a small API in Python. The final project of the level is a small API and a program that calls it.
- **The tools come in a block right before the API groups** (the user; confirmed on 2026-12-22 as "the right approach"), so the student meets each tool just before it is used.
- **Files are taught right before their use in the APIs** (the user), not earlier in the level.
- **Default values for parameters are in the arguments group** together with keyword arguments (the user).
- **Type hints are in this level** (the user: they make code better).
- **`sum`, `min` and `max` are in this level, and the guided project must use them** (the user: otherwise they are forgotten).
- **The guided project of this level is a new one.** The cash machine is only for Básico (the user). Its theme is not decided.
- **Classes and objects are in this level** (the user, from a list that also had comprehensions with sets, `enumerate` and `zip`, and testing with debugging; those two are out of this level). They are used in the level's own project code, written by the student (the user, 2026-12-22: "we can implement them on our own, in our project"), so they stay whatever the API framework needs.

- **The API is built with FastAPI** (the user, 2026-12-22, after comparing it with Flask and Django; the user asked why not Django). Reasons in the comparison: one file for the first route; a returned dict or list becomes JSON; the type hints of the arguments group check the input, so they have a real use; input models are classes, so classes have a use in the API too; a /docs page lets the student try each route in the browser before writing a client. Accepted costs: `@app.get` is a decorator, shown as syntax without explaining how decorators work; the install is `pip install "fastapi[standard]"`; the run command is `fastapi dev main.py`. Django was not chosen because many files come before the first route, a JSON POST is refused by default (CSRF), a real API usually needs Django REST Framework on top, and its database, migrations and settings are not API topics. Documentation notes in the comparison were my impression, not measured.

- **Decorators: a light deck inside the group that builds the API** (the user suggested teaching decorators; then chose the light version over a full group where the student writes their own). The deck shows that a function can be passed to another function, that `@app.get("/produtos")` above a `def` means `app.get("/produtos")(produtos)`, and that FastAPI keeps a table from address to function. The student reads decorators but does not write one, so `*args`/`**kwargs` are not needed.

## Not in this level
- Recursion: the advanced level (the user: it has no immediate use except in very specific scenarios).
- `*args`, `lambda` and docstrings: out of this level's scope (the user; for `lambda`: "I don't see a use for it now"). Which later level takes them is not decided.
- course-basic.md says these, and recursion, are "left to the intermediate level". That text is to be changed when this level is approved.

## History
- 2026-12-21: a first round decided a general intermediate part (tuples, `*args`, `lambda`, recursion, docstrings, `sum`/`min`/`max`, classes, files), then a tools block, then the APIs. On 2026-12-22 the user redid it (the first round was rushed), which gave the decisions above.

## Not decided yet
- The groups and decks, in order (a draft flow was shown to the user on 2026-12-22 and is being revised).
- Tuples: whether they stay (only if the API lessons use them).
- The theme of the guided project.
- How the student uses a web API without depending on someone else's server: the API to use (a public one, or the one built in this level) and what happens when it goes offline.
- The library for calling APIs (for example `requests`, `httpx` or the standard library). It needs a comparison with the user before any lesson is written (see CLAUDE.md, how to discuss and decide). The course does not teach installing Python (course-design.md); whether it teaches `pip install` is open.
- The mini-projects of the level.
