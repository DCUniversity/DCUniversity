# Course design: Básico level
Status: draft
Shared rules for all levels are in course-design.md.

## Outline
- Draft outline of the Básico level, to be corrected with the user (Status: draft): 1 Primeiros passos (a program and print; reading errors). 2 Variáveis e tipos (variables, traced with boxes; types; arithmetic and precedence; input and converting). 3 Decisões (comparisons and if/else; elif; and/or/not, which come after if because they have no use before it; conditions with edge cases). 4 Repetição (while; loop patterns such as counter and accumulator; break and continue). 5 Listas e for (lists; for over a list and over range; loop patterns such as search and biggest; loops inside loops). 6 Textos (strings as a sequence, f-strings). 7 Funções (define and call; parameters and return; scope and the call stack; breaking a problem into functions). Then the final project.
- Lists are in the Básico level (decided by the user, because for loops run over sequences); their place after while and before for was confirmed by the user.
- The Básico level is focused on understanding programming logic, more than on the many features of Python (the user: string methods are not very useful and would be forgotten; f-strings are fine).
- Groups: one group per topic of the outline (7 groups in Básico). Each group gets its own small project. The number of decks per group is not fixed: it follows the ideas the group must teach, with each deck 10 to 25 slides (content/CLAUDE.md). (Status: draft, chosen by the user over smaller groups of one deck each and over 3 to 4 big groups.)

## Group 1 Primeiros passos (Status: approved by the user)
- Deck "Meu primeiro programa": what Python is and what the course is for (short opening); what a program is (instructions followed in order); the computer does exactly what the code says; code and output are different things; `print`, text in quotes; several values in one `print`, separated by commas; comments with `#`; `\n` for a new line only if the deck needs it; code is exact (case, spaces, punctuation); a small experiment changing one thing to see what changes; layout: one instruction per line, related lines together, a blank line between two ideas, shown with two versions of the same program (with and without blank lines) and the test "does the program change?" (no). Indentation is left for group 3.
- Deck "Lendo mensagens de erro": an error is information; where the message appears and what it contains (line and kind); syntax error (missing quote or parenthesis); name error (misspelled or never-created name); read the message from the bottom up; a short routine when an error appears.
- Not in group 1: the quotes-around-numbers difference (moved to group 2, types).
- Mini-project 1, "Ficha de personagem" (Status: approved by the user): show a fixed character card (title, separator lines of `=`, and the lines Nome, Classe, Nível, Vida) with no input. Requirements: (1) the card is shown with `print` only, no input from the user; (2) the card has a title, `=` lines above and below, and the four lines; (3) the character data is fixed in the code, written directly in the `print`; (4) at least one `print` receives two or more values separated by commas, such as `print("Nível: ", 3)`; (5) at least two comments with `#`; (6) blocks of lines for different ideas are separated by a blank line. Self-check list before sending: runs without error, output equals the example line by line, the two comments explain the parts after them, there is at least one blank line between two blocks, and nothing that is not yet taught (no `input`, no variables) is used.

## Group 2 Variáveis e tipos (Status: draft)
- Deck "Variáveis" (about 8 to 10 slides): a variable is a name for a value; `=` assigns; naming rules; reassignment and tracing with boxes; the swap pattern (two variables trade values with a third, temporary variable); `NameError` when a variable is used before it is assigned.
  - Mini-project "Cartão com dados que mudam" (Status: draft, the user likes it): the student stores a person's name, city and phone in variables, prints the card, changes the city by reassigning the variable, and prints the card again. Uses assignment, good names and reassignment only.
- Deck "Tipos" (about 6 to 8 slides): `int`, `float`, `str`; `type()`; the quotes difference (`"5"` is text, `5` is a number); `TypeError` when text and a number are combined.
  - Mini-project "Ficha de tipos" (Status: draft, the user likes it): the student stores an age (`int`), a height (`float`), a name (`str`) and the same age written as text, in four variables. Then prints each value next to its `type()`, so the student sees the quotes difference in the output. Uses variables, `print`, the four values and `type()` only. The flag `bool` is not used here; it comes in group 3.
- Deck "Operações" (about 8 to 10 slides): arithmetic operators; `/` always gives a `float`; precedence and parentheses; mixing `int` and `float`; `ZeroDivisionError`.
  - Mini-project "Divisão da pizza" (Status: draft, the user likes it): the student stores a number of slices and a number of people in variables, then prints each person's share as a decimal (`/`), as whole slices (`//`), and the slices left over (`%`). The three results can be checked against each other by counting the slices. Uses variables, `print` and the three operators only.
- Deck "Entrada e conversão" (about 8 to 10 slides): `input()` always gives text; `int()`, `float()`, `str()`; `ValueError` when a conversion fails.
  - Mini-project "Cadastro rápido" (Status: draft, the user likes it): the student asks for a name, an age and a height with `input`, converts the age and height to numbers, and prints a card. The card also shows the age in months, which uses arithmetic on the converted age. Uses `input`, conversions, variables, arithmetic and `print`.
- Not in group 2: `True` and `False` (moved to group 3, with comparisons).
- Errors appear inside the deck of the topic that causes them. There is no errors deck in group 2.

## Group 3 Decisões (Status: draft)
- Deck "Comparações" (about 6 to 8 slides, no `if` yet): the comparison operators `==`, `!=`, `<`, `>`, `<=`, `>=`; a comparison can be printed, and the result is `True` or `False` (moved from group 2); `==` compares and `=` assigns; `TypeError` when a text and a number are compared with `<`.
  - Mini-project "Tabela de comparações" (Status: draft, the user chose it): the program asks for two numbers with `input` and converts them. It prints the six comparison operators for the two numbers, each line with a label (for example `a == b: False`). It also prints comparisons of calculations on the typed numbers (for example `a + b == 10` or `a / 2 == 3.5`), and the `type()` of each number. Comments explain each block. Uses `input`, conversion, variables, arithmetic, `type()`, `print`, comments and the comparison operators. No `if`.
- Deck "if, else e elif" (about 12 to 14 slides): `if` with a comparison as its condition, `else` for the other case, `elif` for more than two paths; the block under the `if` and its indentation (moved from group 1); why the order of the checks matters; `SyntaxError` for a missing colon, for `=` used where `==` is needed, and for an `elif` or `else` with no `if` before it; `IndentationError` for a block that is not indented.
- Deck "and, or e not" (about 6 to 8 slides): combining conditions; `not` and its effect; edge cases such as `>` versus `>=` at the limit.
- `and`, `or` and `not` come after `if`, because they have no use before it.
- Errors appear inside the deck of the topic that causes them. There is no errors deck in group 3.

## Not decided yet
- The exact list of decks in groups 4 to 7.
- The small project of groups 2 to 7.
- The guided project parts for Básico (see course-design.md, Projects).
