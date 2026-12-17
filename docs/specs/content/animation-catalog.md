# Animation catalog
Status: approved

The catalog is closed: variable boxes, list diagram, dictionary and call stack. Adding an animation means updating this spec first, then the engine. Flowcharts are not animations: use an image.

## Common rules
- An animation is a fenced block that lists its steps, one per click. Its content is read exactly as written.
- Each step gives the full state, with values written as in Python.
- A blank line separates steps. Several blank lines count as one, and blank lines at the start or end of the block are ignored.
- Things that are added appear, removed ones disappear, changed ones update in place.
- The code is not run and values are not compared with Python.
- A value that is not valid Python is an error.
- The exact look belongs to the design specs (../design/).
- Tests only verify that the steps are read and rendered correctly.

## Reading values and errors (Status: draft, decided while building step 3f)
A value is read by our own small reader, so every error can name the exact column. It is never run.
- Numbers, as in Python: whole (`42`, `-7`, `+7`, `1_000`, and `0x1F`, `0o17`, `0b101`) and decimal (`3.14`, `.5`, `5.`, `1e3`, `1_0.5`). Leading zeros on a whole number (`007`) are an error, because Python rejects them too. `1` and `1.0` are different values (so they are two different keys).
- Complex numbers are the imaginary form only: `1j`, `2.5J`, `1e3j`. A sum such as `1+2j` is an expression, so it is an error.
- Text: `'oi'`, `"oi"`, and triple quotes (`'''oi'''`, `"""oi"""`) written on one line. The prefixes `r` (raw, backslashes kept), `u`, `b` (bytes, ASCII only) and `br`/`rb` are allowed, in any case. Pieces written one after the other are joined (`'a' 'b'` is `ab`), but text and bytes cannot be joined. The escapes are `\\ \' \" \a \b \f \n \r \t \v`, octal `\ooo`, `\xhh`, `\uhhhh` and `\Uhhhhhhhh`; any other escape (such as `\q`) and `\N{name}` are errors. An f-string (`f'...'`) is an error: it has to be calculated and values never are.
- `True`, `False`, `None`.
- Tuple: `()`, `(1, 2)`, `(1,)`. One item needs the comma: `(1)` is an error because Python only groups it (kept on purpose, so a lesson about tuples does not hide this mistake).
- List: `[]`, `[1, 'a']`. Dictionary: `{}`, `{'a': 1}`. Set: `{1, 2}` (`{}` is an empty dictionary, as in Python). A final comma is allowed in all of them. Spaces are free.
- A dictionary key or a set item cannot be a list, a dictionary or a set (also not a tuple that holds one). A repeated key or set item is an error (Python would merge a repeated set item; here it is an error because it is almost always a mistake in a lesson).
- The variables block, stack frames and code steps accept every value above. A list diagram and a dictionary diagram are narrower, as their sections say: no dictionary and no set inside them.
- Any other word, an expression (`1 + 2`) or a call (`len(x)`) is an error that says what is allowed.
- A variable name is a valid Python name (letters including accents, numbers and `_`, not starting with a number). A name used twice in one step (or one frame) is an error. The same rule applies to the variables of code steps.
- Marks (`mark=`) follow Python indexes: negative numbers count from the end (`[-1]` is the last item, `[-2:]` the last two). A slice `[a:b]` marks from a up to but not including b, either side may be left out (`[:2]`, `[1:]`), and it must hold at least one item. Unlike Python, a mark that goes outside the list is an error instead of being trimmed. A slice must be the last part of a mark. A `;` must be followed by a mark.
- A list step is the list line and at most one `mark=` line, nothing else. Same for a dictionary step. A list holds no dictionary at any depth; a dictionary holds no dictionary as a value, not even inside a list.
- Errors point at the exact line and column, even inside a value.

## Variable boxes (variables)
Each line is name=value, split at the first =. Each variable is a box holding its value, labelled with its name. It does not have to look like a physical box. Any number of variables, any value type.

```variables
a=2

a=2
b='oi'

a=5
b='oi'
```

## List diagram (list)
A row of cells with their indexes. A step is a line name=[...] with the list name and the full list, optionally followed by a mark= line. A list cannot be named mark.

mark= holds one or more index expressions written as in Python ([1], [-1], [0:2] for a slice, [0][1] for a nested list), separated by ; (e.g. mark=[0]; [2]).

Items: numbers (including complex), text and bytes, True, False, None, tuples and lists (drawn as cells inside cells). A dictionary or a set, at any depth, is an error. A mark outside the list is an error.

```list
nomes=['ana', 'bia']

nomes=['ana', 'bia', 'caio']
mark=[1]

nomes=['ana', 'bia', 'caio']
mark=[0:2]

nomes=['ana', 'bia', 'caio']
mark=[0]; [2]

m=[[1, 2], [3, 4]]
mark=[0][1]
```

## Dictionary (dict)
A two-column table, one row per key. A step is a line name={...} with the dictionary name and its full contents, optionally followed by a mark= line with keys, separated by ; (e.g. mark=['ana']; ['bia']). A dictionary cannot be named mark.

Keys: numbers, text, bytes, True, False, None and tuples. Values: the same, plus lists. A nested dictionary or a set (also inside a list), a repeated key or a mark on a missing key is an error.

```dict
notas={'ana': 8, 'bia': 9}

notas={'ana': 8, 'bia': 9, 'caio': 7}
mark=['caio']
```

## Call stack (stack)
Piled frames, newest on top. A step lists the frames from oldest to newest. A frame is a line name: followed by its variables, one name=value per line, indented by two spaces. A frame may have no variables. Variables are drawn as `name = value` text lines inside the frame.

A variable line before any frame, any other indentation, or a repeated variable in one frame is an error.

```stack
main:
  n=3

main:
  n=3
fatorial:
  n=3
```
