# Course design (how the Python lessons are planned)
Status: draft

Decided with the user in task 1.7, after reading how other courses teach Python (CS50P, Think Python, Python for Everybody, Automate the Boring Stuff, MIT 6.0001, the official tutorial, roadmap.sh).

## Audience
- Someone starting to learn to program, in general, who is curious about how computers work. A university student, smart but new to programming (see content/CLAUDE.md for tone).
- The order is designed freely. It does not follow a university syllabus.

## Order of the course
- The order follows the language features, as most courses do: variables and types, conditionals, loops, functions, lists, dictionaries, and so on. (Chosen by the user over a machine-first order and over a project-first order.)
- Real code is shown from the first slides.
- The Básico level is focused on understanding programming logic, more than on the many features of Python (the user: string methods are not very useful and would be forgotten; f-strings are fine).
- Draft outline of the Básico level, to be corrected with the user (Status: draft): 1 Primeiros passos (a program and print; reading errors). 2 Variáveis e tipos (variables, traced with boxes; types; arithmetic and precedence; input and converting). 3 Decisões (comparisons and if/else; elif; and/or/not, which come after if because they have no use before it; conditions with edge cases). 4 Repetição (while; loop patterns such as counter and accumulator; break and continue). 5 Listas e for (lists; for over a list and over range; loop patterns such as search and biggest; loops inside loops). 6 Textos (strings as a sequence, f-strings). 7 Funções (define and call; parameters and return; scope and the call stack; breaking a problem into functions). Then the final project. Lists are in the Básico level (decided by the user, because for loops run over sequences); their place after while and before for was confirmed by the user.
- Groups: one group per topic of the outline (7 groups in Básico). Each group gets its own small project. The number of decks per group is not fixed: it follows the ideas the group must teach, with each deck 10 to 25 slides (content/CLAUDE.md). (Status: draft, chosen by the user over smaller groups of one deck each and over 3 to 4 big groups.)
- Small project (group mini-project), form (Status: draft, decided by the user): one program of about 40 to 80 lines, using only the ideas of its group and earlier groups. It is described in a downloaded document with: the goal (2 or 3 sentences), examples of a run, numbered requirements that a reviewer can check, and a self-check list the student ticks before sending the work. No hints and no extra challenge. Checked by a person who reads the code and runs it. Theme, length and whether group 7 reuses group 5's program are still open, group by group.
- Group 1 Primeiros passos (Status: approved by the user):
  - Deck "Meu primeiro programa": what Python is and what the course is for (short opening); what a program is (instructions followed in order); the computer does exactly what the code says; code and output are different things; `print`, text in quotes; several values in one `print`, separated by commas; comments with `#`; `\n` for a new line only if the deck needs it; code is exact (case, spaces, punctuation); a small experiment changing one thing to see what changes; layout: one instruction per line, related lines together, a blank line between two ideas, shown with two versions of the same program (with and without blank lines) and the test "does the program change?" (no). Indentation is left for group 3.
  - Deck "Lendo mensagens de erro": an error is information; where the message appears and what it contains (line and kind); syntax error (missing quote or parenthesis); name error (misspelled or never-created name); read the message from the bottom up; a short routine when an error appears.
  - Not in group 1: the quotes-around-numbers difference (moved to group 2, types).
- The exact list of decks in the other groups is not decided yet.

## Projects
- The course has three layers of project (Status: draft, decided by the user):
  - A small project per group, self-contained, that uses that group's ideas.
  - A guided project that grows: it gets a new part after every group the student finishes, and it guides the student step by step.
  - A final project that unifies everything, which the student does alone.
- The guidance of the guided project is about where to put files and how to organise the work, not about exactly how to write the code (the user). How much guidance exactly is not decided yet.
- Showing real code in the lessons does not mean giving the student the project. The lessons teach with code on screen. In a project the student writes the solution: neither project hands over the finished code. A guided project gives guidance (steps, hints, what to try next), not the answer. How much guidance exactly is not decided yet. (Status: draft, said by the user)
- Projects are not checked automatically: people read the student's work. The student receives a document that describes what to do. (Status: draft, said by the user)
- The project document is a file the student downloads, not a deck. The student already has Python and runs their code themselves; the course does not teach installing it or running it. (Status: draft, said by the user)
- The theme of the guided project is a cash machine (caixa eletrônico), chosen by the user (Status: draft). Draft of the parts: group 2 a balance, a name and a deposit read with input; group 3 a withdrawal only when the balance is enough; group 4 a menu that repeats until the student leaves; group 5 a list of transactions and a statement that loops over it; group 6 the statement formatted with f-strings; group 7 the same program split into functions such as deposit, withdraw and show balance.
- Not decided yet: the small project of each group, how the download is offered (the exercises download wanted on the end screen, see below, is the likely place), where the project documents sit in the hierarchy (they are downloads, not decks), how long they are, and whether the guided project needs several files and so imports (the user said the guidance covers where to put files).
- Related, from the roadmap: an exercises download on the end screen of a deck is wanted later (1-slides-site.md). Projects may overlap with it, to be decided with the user.
