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

- **The library for calling APIs is `requests`** (the user left the choice to me: "the easiest to teach"). My reasons: `requests.get(url, params=..., timeout=5)` and `resposta.json()` are as short as a call can be; it is the library most Python tutorials and answers use (my impression, not measured); it has been stable for years (first release 2011). `httpx` has almost the same calls and a default timeout, but it adds nothing a beginner needs here. The standard library (`urllib.request`) needs more code for the same call (opening, reading bytes, decoding, then `json.loads`). The student installs it with `pip install requests`.
- **The API the student calls is a small project of ours, run on the student's own computer** (the user). So the lessons do not depend on someone else's server staying online or free. My reading, to confirm when the decks are planned: the course gives the student a small FastAPI program (one file) that they run with `fastapi dev`, and the "Usando APIs" group calls it at `http://127.0.0.1:8000`. That means FastAPI is installed and run (as a ready program, not explained) before the "Construindo APIs" group teaches it. How the file reaches the student (for example a download on the end screen, like the exercises PDF) is not decided.
- **Tuples only if needed** (the user): no group or deck for tuples. A tuple is shown only where an API lesson needs one, and explained there.

## Flow (Status: draft, approved by the user 2026-12-22)
9 groups, 34 decks. The tools block comes first, then the APIs. Every tool group uses API-shaped data in its examples (a weather forecast, a list of products), so the student sees what each tool is for before the API arrives.

**Tools block**

| # | Group | Decks | Used later in |
|---|---|---|---|
| 1 | Módulos e imports | `import` and `from`; the standard library (`math`, `random`); `pip install` | Every API program starts by importing an installed library |
| 2 | Argumentos e tipos | default values; keyword arguments; type hints | `requests.get(url, params=..., timeout=5)`, and the API's own functions |
| 3 | Dados aninhados | lists of dictionaries; dictionaries of lists; `sum`, `min`, `max` over them | An API answer has this shape (the total of prices, the hottest day) |
| 4 | JSON e arquivos | the `json` module; reading and writing files; saving and loading JSON | Saving an answer; the API built later keeps its data in a file |
| 5 | Erros com try/except | `try`/`except`; specific errors and `finally`; `raise` | The network fails; the API built later answers with errors |

**APIs**

| # | Group | Decks |
|---|---|---|
| 6 | O que é uma API | client and server; URL, request and response; methods and status codes |
| 7 | Usando APIs | first GET (start our ready API file with `fastapi dev`, call it with `requests`); query parameters; reading the JSON answer; errors and timeouts; headers and keys; POST |
| 8 | Classes e objetos | `class` and `__init__`; methods; a list of objects |
| 9 | Construindo APIs | first route; decorators (the light deck above); JSON in and out; parameters; validation; saving to a file; calling your own API |

- The final project is a small API plus a program that calls it. The guided project has one part per group and uses `sum`, `min` and `max`.
- My assumptions, not yet confirmed by the user:
  - In "headers and keys", our local API asks for a key in a header, so no outside service is needed.
  - The decorators deck comes right after the first route, once the student has seen `@app.get`.

## Not in this level
- Recursion: the advanced level (the user: it has no immediate use except in very specific scenarios).
- `*args`, `lambda` and docstrings: out of this level's scope (the user; for `lambda`: "I don't see a use for it now"). Which later level takes them is not decided.
- course-basic.md says these, and recursion, are "left to the intermediate level". That text is to be changed when this level is approved.

## History
- 2026-12-21: a first round decided a general intermediate part (tuples, `*args`, `lambda`, recursion, docstrings, `sum`/`min`/`max`, classes, files), then a tools block, then the APIs. On 2026-12-22 the user redid it (the first round was rushed), which gave the decisions above.

## Not decided yet
- The theme of the guided project (it must use `sum`, `min` and `max`).
- How the student gets the small API program of ours (see above), and what it serves (its theme could match the guided project).
- The course does not teach installing Python (course-design.md); `pip install` is taught in the imports group (group 1 of the flow).
- The mini-projects of the level.
