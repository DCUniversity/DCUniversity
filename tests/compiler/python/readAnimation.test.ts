// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  readAnimation,
  readDictAnimation,
  readListAnimation,
  readStackAnimation,
  readVariablesAnimation,
} from '../../../src/compiler/python/readAnimation';
import { codeOf, errorFrom, position } from '../../helpers/markdown';
import { int, items, text } from '../../helpers/values';

const fenced = (lang: string, content: string, meta = '') =>
  '```' + lang + (meta ? ' ' + meta : '') + '\n' + content + '\n```';
const variables = (content: string) => readVariablesAnimation(codeOf(fenced('variables', content)), 'a.md');
const list = (content: string) => readListAnimation(codeOf(fenced('list', content)), 'a.md');
const dict = (content: string) => readDictAnimation(codeOf(fenced('dict', content)), 'a.md');
const stack = (content: string) => readStackAnimation(codeOf(fenced('stack', content)), 'a.md');

describe('readVariablesAnimation', () => {
  it('reads every step, each with the full list of variables', () => {
    const block = variables("a=2\n\na=2\nb='oi'\n\na=5\nb='oi'");

    expect(block.kind).toBe('variables');
    expect(block.steps).toEqual([
      { variables: [{ name: 'a', value: int('2') }] },
      {
        variables: [
          { name: 'a', value: int('2') },
          { name: 'b', value: text("'oi'", 'oi') },
        ],
      },
      {
        variables: [
          { name: 'a', value: int('5') },
          { name: 'b', value: text("'oi'", 'oi') },
        ],
      },
    ]);
  });

  it('accepts a value of any type, even a dictionary or a set', () => {
    const block = variables("a=[1, 2]\nb={'x': 1}\nc=(1,)\nd=None\ne={1, 2}\nf=2j\ng=b'x'");

    expect(block.steps[0].variables.map((variable) => variable.value.kind)).toEqual([
      'list',
      'dict',
      'tuple',
      'none',
      'set',
      'complex',
      'bytes',
    ]);
  });

  it('reads a file saved with Windows line endings', () => {
    const node = codeOf('```variables\r\na=1\r\n\r\na=2\r\n```');

    expect(readVariablesAnimation(node, 'a.md').steps).toHaveLength(2);
  });

  it('rejects a block with no step', () => {
    const error = errorFrom(() => variables(''));

    expect(error.reason).toBe('A variables block needs at least one step.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a line that is not name=value, at the line of the file', () => {
    const error = errorFrom(() => variables('a=1\n\nb'));

    expect(error.reason).toContain('A variable must be written name=value');
    expect(position(error)).toEqual([4, 1]);
  });

  it('rejects a value that is not valid Python, at its column', () => {
    const error = errorFrom(() => variables('a=1\nb=true'));

    expect(error.reason).toContain('"true" is not a valid value');
    expect(position(error)).toEqual([3, 3]);
  });

  it('rejects a variable used twice in a step, but not in different steps', () => {
    expect(variables('a=1\n\na=2').steps).toHaveLength(2);
    expect(errorFrom(() => variables('a=1\na=2')).reason).toBe(
      'The variable "a" appears twice in this step.',
    );
  });
});

describe('readListAnimation', () => {
  it('reads the name and the items of each step', () => {
    const block = list("nomes=['ana', 'bia']");

    expect(block.kind).toBe('listDiagram');
    expect(block.steps).toEqual([
      { name: 'nomes', items: [text("'ana'", 'ana'), text("'bia'", 'bia')], marks: [] },
    ]);
  });

  it('reads the marks of a step', () => {
    const block = list("n=[1, 2, 3]\nmark=[0]; [1:3]\n\nn=[1, 2, 3]\nmark=[2]");

    expect(block.steps[0].marks).toEqual([{ path: [0] }, { path: [], slice: { from: 1, to: 3 } }]);
    expect(block.steps[1].marks).toEqual([{ path: [2] }]);
  });

  it('reads nested lists and tuples as items', () => {
    const block = list('m=[[1, 2], (3, 4)]\nmark=[0][1]');

    expect(block.steps[0].items).toEqual([
      items('list', '[1, 2]', [int('1'), int('2')]),
      items('tuple', '(3, 4)', [int('3'), int('4')]),
    ]);
    expect(block.steps[0].marks).toEqual([{ path: [0, 1] }]);
  });

  it('allows an empty list and a different list name in each step', () => {
    const block = list('a=[]\n\nb=[1]');

    expect(block.steps.map((step) => step.name)).toEqual(['a', 'b']);
  });

  it('rejects a list named mark, at the line', () => {
    const error = errorFrom(() => list('mark=[1]'));

    expect(error.reason).toBe('A list cannot be named mark. A step starts with the list: name=[...].');
    expect(position(error)).toEqual([2, 1]);
  });

  it('rejects a value that is not a list, even a tuple', () => {
    const error = errorFrom(() => list('a=5'));
    const tuple = errorFrom(() => list('a=(1, 2)'));

    expect(error.reason).toBe('A list step needs a list: name=[...].');
    expect(position(error)).toEqual([2, 1]);
    expect(tuple.reason).toBe('A list step needs a list: name=[...].');
  });

  it('accepts dictionaries and sets as items', () => {
    const block = list("a=[{'x': 1}, {2}, [3], (4,)]");

    expect(block.steps[0].items.map((item) => item.kind)).toEqual(['dict', 'set', 'list', 'tuple']);
  });

  it('reads a 3x3 matrix, and marks one cell or one row of it', () => {
    const block = list('m=[[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nmark=[1][2]; [2]');

    expect(block.steps[0].items).toHaveLength(3);
    expect(block.steps[0].marks).toEqual([{ path: [1, 2] }, { path: [2] }]);
  });

  it('reads lists of lists of lists, with no limit when there is no dictionary', () => {
    const block = list('c=[[[1, 2], [3, 4]], [[5, 6], [[7]], [8]]]\nmark=[1][1][0][0]');

    expect(block.steps[0].marks).toEqual([{ path: [1, 1, 0, 0] }]);
  });

  it('marks a key of a dictionary inside the list', () => {
    const block = list("a=[{'nome': 'Ana', 'idade': 20}]\nmark=[0]['idade']");

    expect(block.steps[0].marks).toEqual([{ path: [0, 1] }]);
  });

  it('rejects a mark that goes inside a set item, which has no positions', () => {
    const error = errorFrom(() => list('a=[{1, 2}]\nmark=[0][0]'));

    expect(error.reason).toBe(
      'The item {1, 2} is not a list, a tuple or a dictionary, so nothing inside it can be marked.',
    );
  });

  it('rejects more than two levels when a dictionary is inside, at the line', () => {
    const tooDeep = errorFrom(() => list("a=[1]\n\na=[{'notas': [8, 9]}]"));

    expect(tooDeep.reason).toBe(
      'A list diagram that holds a dictionary can have two levels at most, like a list of dictionaries. This one has 3 levels.',
    );
    expect(position(tooDeep)).toEqual([4, 1]);
    expect(errorFrom(() => list("a=[[{'x': 1}]]")).reason).toContain('has 3 levels');
  });

  it('accepts complex numbers, bytes and joined text as items', () => {
    const block = list("a=[1j, b'x', 'a' 'b']");

    expect(block.steps[0].items.map((item) => item.kind)).toEqual(['complex', 'bytes', 'str']);
  });

  it('rejects a second line that is not mark=, and a third line', () => {
    const second = errorFrom(() => list('a=[1]\nb=[2]'));
    const third = errorFrom(() => list('a=[1]\nmark=[0]\nmark=[0]'));

    expect(second.reason).toBe('A step is the list line and, optionally, one mark= line.');
    expect(position(second)).toEqual([3, 1]);
    expect(position(third)).toEqual([4, 1]);
  });

  it('rejects a mark outside the list, at its line', () => {
    const error = errorFrom(() => list('a=[1]\n\na=[1, 2]\nmark=[5]'));

    expect(error.reason).toContain('The mark [5] is outside the list');
    expect(position(error)).toEqual([5, 6]);
  });

  it('rejects a block with no step', () => {
    expect(errorFrom(() => list('')).reason).toBe('A list block needs at least one step.');
  });

  it('rejects a value that is not valid Python', () => {
    expect(errorFrom(() => list('a=[1, x]')).reason).toContain('"x" is not a valid value');
  });
});

describe('readDictAnimation', () => {
  it('reads the name and the entries of each step', () => {
    const block = dict("notas={'ana': 8, 'bia': 9}");

    expect(block.kind).toBe('dict');
    expect(block.steps).toEqual([
      {
        name: 'notas',
        entries: [
          { key: text("'ana'", 'ana'), value: int('8') },
          { key: text("'bia'", 'bia'), value: int('9') },
        ],
        marks: [],
      },
    ]);
  });

  it('reads the marks of a step', () => {
    const block = dict("n={'ana': 8, 'bia': 9}\nmark=['bia']");

    expect(block.steps[0].marks).toEqual([{ path: [1] }]);
  });

  it('marks inside the list that is the value of a key', () => {
    const block = dict("n={'ana': [8, 9]}\nmark=['ana'][1]");

    expect(block.steps[0].marks).toEqual([{ path: [0, 1] }]);
  });

  it('marks inside a dictionary that is the value of a key', () => {
    const block = dict("n={'ana': {'p1': 8, 'p2': 9}}\nmark=['ana']['p2']");

    expect(block.steps[0].marks).toEqual([{ path: [0, 1] }]);
  });

  it('rejects more than two levels, at the line', () => {
    const error = errorFrom(() => dict("a={}\n\na={'ana': {'notas': {'p1': 8}}}"));

    expect(error.reason).toBe(
      'A dictionary diagram can have two levels at most, like a dictionary of lists or of dictionaries. This one has 3 levels.',
    );
    expect(position(error)).toEqual([4, 1]);
    expect(errorFrom(() => dict("a={'ana': [{'x': 1}]}")).reason).toContain('has 3 levels');
  });

  it('accepts lists and tuples as values, and tuples as keys', () => {
    const block = dict("d={(1, 2): [3, 4], 'x': (5,)}");

    expect(block.steps[0].entries).toHaveLength(2);
  });

  it('accepts an empty dictionary', () => {
    expect(dict('d={}').steps[0].entries).toEqual([]);
  });

  it('rejects a dictionary named mark, at the line', () => {
    const error = errorFrom(() => dict('mark={}'));

    expect(error.reason).toBe(
      'A dictionary cannot be named mark. A step starts with the dictionary: name={...}.',
    );
    expect(position(error)).toEqual([2, 1]);
  });

  it('rejects a value that is not a dictionary', () => {
    const error = errorFrom(() => dict('a=[1]'));

    expect(error.reason).toBe('A dictionary step needs a dictionary: name={...}.');
  });

  it('accepts a dictionary, a set or an f-string as a value, also inside a list', () => {
    const block = dict("a={'x': {'y': 1}, 'z': [2, 3], 'w': {3}, 'f': f'{n}'}");

    expect(block.steps[0].entries.map((entry) => entry.value.kind)).toEqual([
      'dict',
      'list',
      'set',
      'str',
    ]);
  });

  it('rejects a repeated key, at the second key', () => {
    const error = errorFrom(() => dict("a={'x': 1, 'x': 2}"));

    expect(error.reason).toBe("The key 'x' appears twice in the dictionary.");
    expect(position(error)).toEqual([2, 12]);
  });

  it('rejects a mark on a key that is missing', () => {
    const error = errorFrom(() => dict("a={'x': 1}\nmark=['y']"));

    expect(error.reason).toBe("The mark 'y' is not a key of the dictionary.");
    expect(position(error)).toEqual([3, 6]);
  });

  it('rejects a second line that is not mark=, and a third line', () => {
    expect(errorFrom(() => dict("a={}\nb={}")).reason).toBe(
      'A step is the dictionary line and, optionally, one mark= line.',
    );
    expect(errorFrom(() => dict("a={'x': 1}\nmark=['x']\nmark=['x']")).reason).toContain(
      'A step is the dictionary line',
    );
  });

  it('rejects a block with no step', () => {
    expect(errorFrom(() => dict('')).reason).toBe('A dictionary block needs at least one step.');
  });
});

describe('readStackAnimation', () => {
  it('reads the frames of each step, oldest first, with their variables', () => {
    const block = stack('main:\n  n=3\n\nmain:\n  n=3\nfatorial:\n  n=3\n  r=None');

    expect(block.kind).toBe('stack');
    expect(block.steps).toEqual([
      { frames: [{ name: 'main', variables: [{ name: 'n', value: int('3') }] }] },
      {
        frames: [
          { name: 'main', variables: [{ name: 'n', value: int('3') }] },
          {
            name: 'fatorial',
            variables: [
              { name: 'n', value: int('3') },
              { name: 'r', value: { kind: 'none', source: 'None', value: 'None' } },
            ],
          },
        ],
      },
    ]);
  });

  it('allows a frame with no variables, and a frame name used twice (recursion)', () => {
    const block = stack('main:\nf:\nf:');

    expect(block.steps[0].frames.map((frame) => frame.name)).toEqual(['main', 'f', 'f']);
    expect(block.steps[0].frames[0].variables).toEqual([]);
  });

  it('allows the same variable name in different frames', () => {
    const block = stack('a:\n  n=1\nb:\n  n=2');

    expect(block.steps[0].frames.map((frame) => frame.variables[0].name)).toEqual(['n', 'n']);
  });

  it('ignores spaces after the colon of a frame, and reads Windows line endings', () => {
    const block = readStackAnimation(codeOf('```stack\r\nmain:  \r\n  n=1\r\n```'), 'a.md');

    expect(block.steps[0].frames[0]).toEqual({ name: 'main', variables: [{ name: 'n', value: int('1') }] });
  });

  it('rejects a variable before any frame, indented or not', () => {
    const indented = errorFrom(() => stack('  n=3'));
    const plain = errorFrom(() => stack('n=3'));

    expect(indented.reason).toBe('A variable must be inside a frame. Write the frame first, like main:.');
    expect(position(indented)).toEqual([2, 1]);
    expect(plain.reason).toBe('A variable must be inside a frame. Write the frame first, like main:.');
  });

  it.each([' n=3', '   n=3', '    n=3', '\tn=3', 'n=3'])('rejects the variable line "%s" after a frame', (variable) => {
    const error = errorFrom(() => stack('main:\n' + variable));

    expect(error.reason).toBe('A variable inside a frame is indented by exactly two spaces.');
    expect(position(error)).toEqual([3, 1]);
  });

  it('rejects a frame line without a colon, or with text after it', () => {
    const none = errorFrom(() => stack('main'));
    const after = errorFrom(() => stack('main: x'));

    expect(none.reason).toBe('A frame is written as its name followed by a colon, like main:.');
    expect(position(none)).toEqual([2, 1]);
    expect(after.reason).toBe('A frame is written as its name followed by a colon, like main:.');
  });

  it('rejects a frame name that is not a valid name', () => {
    const error = errorFrom(() => stack('1main:'));

    expect(error.reason).toBe(
      '"1main" is not a valid frame name. Use letters, numbers and _, and do not start with a number.',
    );
  });

  it('rejects a variable used twice in a frame, at the second one', () => {
    const error = errorFrom(() => stack('main:\n  n=1\n  n=2'));

    expect(error.reason).toBe('The variable "n" appears twice in this frame.');
    expect(position(error)).toEqual([4, 3]);
  });

  it('rejects a value that is not valid Python, at its column', () => {
    const error = errorFrom(() => stack('main:\n  n=x'));

    expect(error.reason).toContain('"x" is not a valid value');
    expect(position(error)).toEqual([3, 5]);
  });

  it('rejects a block with no step', () => {
    expect(errorFrom(() => stack('')).reason).toBe('A stack block needs at least one step.');
  });
});

describe('readAnimation', () => {
  it.each([
    ['variables', 'a=1', 'variables'],
    ['list', 'a=[1]', 'listDiagram'],
    ['dict', 'a={}', 'dict'],
    ['stack', 'main:', 'stack'],
  ])('reads a %s block', (lang, content, kind) => {
    expect(readAnimation(codeOf(fenced(lang, content)), 'a.md').kind).toBe(kind);
  });

  it('rejects a block that is not an animation, at the block', () => {
    const error = errorFrom(() => readAnimation(codeOf(fenced('python', 'x')), 'a.md'));

    expect(error.reason).toBe('"python" is not an animation block.');
    expect(position(error)).toEqual([1, 1]);
  });

  it.each(['variables', 'list', 'dict', 'stack'])('rejects a setting on a %s block', (lang) => {
    const error = errorFrom(() => readAnimation(codeOf(fenced(lang, 'x', 'fast')), 'a.md'));

    expect(error.reason).toBe(`A ${lang} block has no settings. Remove "fast".`);
    expect(position(error)).toEqual([1, 1]);
  });
});
