# Course design (shared rules for all levels)
Status: draft

Decided with the user in task 1.7, after reading how other courses teach Python (CS50P, Think Python, Python for Everybody, Automate the Boring Stuff, MIT 6.0001, the official tutorial, roadmap.sh).
## Map of the course specs
- course-design.md (this file): shared rules for all levels.
- course-basic.md: the Básico level (groups, decks, mini-projects). Status: draft, group 1 approved.
- course-intermediate.md: the Intermediário level (theme: APIs). Status: draft, being decided.
- Later levels: one file each, written when the level is reached.

## Audience
- Someone starting to learn to program, in general, who is curious about how computers work. A university student, smart but new to programming (see content/CLAUDE.md for tone).
- The order is designed freely. It does not follow a university syllabus.

## Order of the course
- The order follows the language features, as most courses do: variables and types, conditionals, loops, functions, lists, dictionaries, and so on. (Chosen by the user over a machine-first order and over a project-first order.)
- Real code is shown from the first slides.

## Projects
- The course has three layers of project (Status: draft, decided by the user):
  - A small project per group, self-contained, that uses that group's ideas.
  - A guided project that grows: it gets a new part after every group the student finishes. Since 2026-12-21 (the user) a part is written like a mini-project, with no step-by-step "Passos" section (see course-basic.md).
  - A final project that unifies everything, which the student does alone.
- Mini-projects (Status: draft, decided by the user): from group 2 onward, one mini-project per deck (group 1 keeps its single project). Each uses only the ideas of its deck and earlier decks. Length is not fixed. Each is described in a downloaded document with: the goal (2 or 3 sentences), examples of a run, numbered requirements that a reviewer can check, and a self-check list the student ticks before sending the work. No hints and no extra challenge. Checked by a person who reads the code and runs it. Theme is chosen per project.
- The guidance of the guided project is about where to put files and how to organise the work, not about exactly how to write the code (the user). How much guidance exactly is not decided yet.
- Showing real code in the lessons does not mean giving the student the project. The lessons teach with code on screen. In a project the student writes the solution: neither project hands over the finished code. A guided project gives guidance (steps, hints, what to try next), not the answer. How much guidance exactly is not decided yet. (Status: draft, said by the user)
- Projects are not checked automatically: people read the student's work. The student receives a document that describes what to do. (Status: draft, said by the user)
- The project document is a file the student downloads, not a deck. The student already has Python and runs their code themselves; the course does not teach installing it or running it. (Status: draft, said by the user)
- The theme of the guided project is a cash machine (caixa eletrônico), chosen by the user (Status: draft). Its parts per group are in course-basic.md.
- The mini-project of a deck is the document the student downloads from the end screen of that deck (Status: draft, decided by the user). The end screen's "Baixar exercícios" button (see 1-slides-site.md) is where it is offered.
- That download will also hold exercises for the deck, not only the mini-project (Status: draft, said by the user). How the exercises and the mini-project relate in the same document is not decided yet.
- The "Baixar exercícios" button downloads the proposed exercises (Status: draft, said by the user). The exercise documents replicate the style of a sample document the user supplied (a PDF with pages titled with a teal heading, sections Entrada, Saída and Exemplos, and the club's name in the footer). How the PDF is made and delivered is in exercises-pdf.md (built).
- Every download holds both the mini-project of the deck and exercises, and at least 3 small exercises that train what the deck taught (Status: draft, said by the user). Group 1 has one mini-project for the whole group, and it goes in the download of deck 2, the last deck of the group (decided by the user); deck 1's download holds only exercises.
- Approval of the exercise documents (Status: draft, said by the user, my reading to confirm): the first document is replicated as an artifact and the user confirms the design (confirmed by the user for the group 1 deck 1 sample). After that approval, the documents of the other decks of group 1 need no approval from the user.
- Exercise documents (Status: draft, my assumptions while the user was away; the user can change them). One Markdown file per deck, in the group's exercises folder (content-structure.md), with the same name as the deck. Format: each problem is a level 1 heading (its title) with the statement under it; then level 2 sections Entrada, Saída and Exemplos; Exemplos holds level 3 headings "Exemplo 1", "Exemplo 2" and so on, each with a line "**Entrada:** ..." and "**Saída:**" followed by a ```text block for the output. A closing note (optional) goes after the last example. The mini-project is a problem whose title starts with "Mini-projeto:", and it also has the sections Requisitos (a numbered list) and Antes de enviar (a list of checks). A part of the guided project (Status: draft, my assumption) is a problem whose title starts with "Projeto guiado:" and goes in the exercise document of the last deck of its group; a final project starts with "Projeto final:". Both have the same sections as a mini-project (changed on 2026-12-21 by the user: the guided part no longer has a section Passos; before, it had one with the steps that guided the student). The first problems are the exercises (at least 3, small, training what the deck taught); the mini-project, when the deck has one, comes last. Tests (tests/content-check/exercises.test.ts) check that every deck has a document, with at least 3 exercises and the sections above. The PDF that the button downloads is made from this file in the style of the sample document (see exercises-pdf.md).
- Not decided yet: where the project documents sit in the hierarchy (they are downloads, not decks), how long they are, and whether the guided project needs several files and so imports (the user said the guidance covers where to put files).
- Related, from the roadmap: an exercises download on the end screen of a deck is wanted later (1-slides-site.md). Projects may overlap with it, to be decided with the user.

## Open, not discussed yet
- Each slide should have its own individual problem for the student to solve. How these problems fit into the decks and the slide format is to be decided later, with the user.
