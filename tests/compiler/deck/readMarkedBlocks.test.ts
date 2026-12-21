// @vitest-environment node
import { describe, expect, it } from 'vitest';
import {
  checkClosed,
  checkNoLabel,
  checkSettings,
  readBigText,
  readCallout,
  readCard,
  readCards,
  readMarkedBlock,
  readOutput,
  readParagraphs,
} from '../../../src/compiler/deck/readMarkedBlocks';
import { blockOf, errorFrom, position } from '../../helpers/markdown';
import { run } from '../../helpers/runs';

const callout = (inside: string, settings = '{type="tip"}') =>
  `:::callout${settings}\n${inside}\n:::`;

describe('checkSettings', () => {
  it('accepts the allowed settings, and a block with none', () => {
    expect(() => checkSettings(blockOf(':::card{name="A" code="b"}\n1\n:::'), 'a.md', ['name', 'code'])).not.toThrow();
    expect(() => checkSettings(blockOf(':::text\nOlá.\n:::'), 'a.md', [])).not.toThrow();
  });

  it('rejects a setting that is not allowed, at the block', () => {
    const error = errorFrom(() => checkSettings(blockOf(':::card{x="1"}\n1\n:::'), 'a.md', ['name']));

    expect(error.reason).toBe('The setting "x" is not allowed in a "card" block. Allowed: name.');
    expect(position(error)).toEqual([1, 1]);
  });
});

describe('checkClosed', () => {
  const check = (md: string) => checkClosed(blockOf(md), 'a.md', md);

  it('accepts a block closed by a line of colons', () => {
    expect(() => check(':::text\nOlá.\n:::')).not.toThrow();
  });

  it('accepts an outer block closed with more colons than it opened with', () => {
    expect(() => check('::::cards\n:::card\n1\n:::\n::::')).not.toThrow();
  });

  it('accepts Windows line endings and trailing spaces after the closing marker', () => {
    expect(() => check(':::text\r\nOlá.\r\n::: ')).not.toThrow();
  });

  it('rejects a block with no closing line, at the block', () => {
    const error = errorFrom(() => check(':::text\nOlá.'));

    expect(error.reason).toBe('The "text" block is never closed. Close it with ::: on its own line.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects an outer block that was closed by the fence of an inner one', () => {
    const error = errorFrom(() => check('::::cards\n:::card\n1\n:::'));

    expect(error.reason).toContain('The "cards" block is never closed');
  });
});

describe('checkNoLabel', () => {
  it('accepts a block with no label', () => {
    expect(() => checkNoLabel(blockOf(':::text\nOlá.\n:::'), 'a.md')).not.toThrow();
  });

  it('rejects a label, at the label', () => {
    const error = errorFrom(() => checkNoLabel(blockOf(':::text[rótulo]\nOlá.\n:::'), 'a.md'));

    expect(error.reason).toBe('A label ([...]) is not allowed in a "text" block.');
    expect(position(error)).toEqual([1, 8]);
  });
});

describe('readParagraphs', () => {
  it('reads every paragraph as runs, in order', () => {
    const md = callout('Primeiro **forte**.\n\nSegundo.');

    expect(readParagraphs(blockOf(md), 'a.md')).toEqual([
      [run('Primeiro '), run('forte', { bold: true }), run('.')],
      [run('Segundo.')],
    ]);
  });

  it('rejects an empty block, at the block', () => {
    const error = errorFrom(() => readParagraphs(blockOf(':::callout{type="tip"}\n:::'), 'a.md'));

    expect(error.reason).toBe('A "callout" block cannot be empty.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects anything but paragraphs, at the first thing that is not one', () => {
    const error = errorFrom(() => readParagraphs(blockOf(callout('Texto.\n\n- um')), 'a.md'));

    expect(error.reason).toBe('A "callout" block can hold only paragraphs.');
    expect(position(error)).toEqual([4, 1]);
  });

  it('rejects a label written in brackets, at the label', () => {
    const md = ':::callout[rótulo]{type="tip"}\nTexto.\n:::';

    const error = errorFrom(() => readParagraphs(blockOf(md), 'a.md'));

    expect(error.reason).toBe('A label ([...]) is not allowed in a "callout" block.');
    expect(position(error)).toEqual([1, 11]);
  });
});

describe('readCallout', () => {
  const calloutOf = (md: string) => readCallout(blockOf(md), 'a.md', md);

  it.each(['tip', 'warning', 'mistake', 'note'] as const)('reads the type %s', (type) => {
    const block = calloutOf(callout('Texto.', `{type="${type}"}`));

    expect(block).toEqual({ kind: 'callout', type, paragraphs: [[run('Texto.')]] });
  });

  it('rejects a callout with no type', () => {
    const error = errorFrom(() => calloutOf(callout('Texto.', '')));

    expect(error.reason).toBe('A callout needs a type, for example :::callout{type="tip"}.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a type that is not in the list', () => {
    const error = errorFrom(() => calloutOf(callout('Texto.', '{type="danger"}')));

    expect(error.reason).toBe(
      '"danger" is not a callout type. Use tip, warning, mistake or note.',
    );
  });

  it('rejects a setting that callouts do not have', () => {
    const error = errorFrom(() => calloutOf(callout('Texto.', '{type="tip" size="2"}')));

    expect(error.reason).toBe(
      'The setting "size" is not allowed in a "callout" block. Allowed: type.',
    );
  });

  it('rejects a callout that is never closed, at the callout', () => {
    const error = errorFrom(() => calloutOf(':::callout{type="tip"}\nTexto sem fim.'));

    expect(error.reason).toBe(
      'The "callout" block is never closed. Close it with ::: on its own line.',
    );
    expect(position(error)).toEqual([1, 1]);
  });
});

describe('readBigText', () => {
  const bigTextOf = (md: string) => readBigText(blockOf(md), 'a.md', md);

  it('reads the paragraphs, with inline code', () => {
    const block = bigTextOf(':::text\nQual o resultado de `print(x)`?\n:::');

    expect(block).toEqual({
      kind: 'text',
      paragraphs: [[run('Qual o resultado de '), run('print(x)', { code: true }), run('?')]],
    });
  });

  it('rejects any setting', () => {
    const error = errorFrom(() => bigTextOf(':::text{size="1"}\nOlá.\n:::'));

    expect(error.reason).toBe(
      'The setting "size" is not allowed in a "text" block. This block has no settings.',
    );
  });

  it('rejects an empty block', () => {
    const error = errorFrom(() => bigTextOf(':::text\n:::'));

    expect(error.reason).toBe('A "text" block cannot be empty.');
  });

  it('rejects a block that is never closed', () => {
    const error = errorFrom(() => bigTextOf(':::text\nOlá.'));

    expect(error.reason).toContain('is never closed');
  });
});

describe('readCard', () => {
  const card = (md: string) => readCard(blockOf(md), 'a.md', md);

  it('reads the name, the code name and one value per line', () => {
    expect(card(':::card{name="Inteiros" code="int(n)"}\n1\n2\n:::')).toEqual({
      values: ['1', '2'],
      name: 'Inteiros',
      code: 'int(n)',
    });
  });

  it('reads a card with neither name nor code name', () => {
    expect(card(':::card\nx\n:::')).toEqual({ values: ['x'] });
  });

  it('reads the lines exactly as written, never as Markdown', () => {
    expect(card(':::card\n*2*\n**b** [a](b) <i>\n:::').values).toEqual(['*2*', '**b** [a](b) <i>']);
  });

  it('skips blank lines', () => {
    expect(card(':::card\n1\n\n2\n:::').values).toEqual(['1', '2']);
  });

  it('reads a file saved with Windows line endings', () => {
    expect(card(':::card{name="A"}\r\n1\r\n2\r\n:::').values).toEqual(['1', '2']);
  });

  it('treats a setting with no value as absent', () => {
    expect(card(':::card{name}\nx\n:::')).toEqual({ values: ['x'] });
  });

  it('rejects a card with no value, at the card', () => {
    const error = errorFrom(() => card(':::card{name="A"}\n:::'));

    expect(error.reason).toBe('A card needs at least one value.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a setting that cards do not have', () => {
    const error = errorFrom(() => card(':::card{title="A"}\n1\n:::'));

    expect(error.reason).toBe(
      'The setting "title" is not allowed in a "card" block. Allowed: name, code.',
    );
  });

  it('rejects a card that is never closed', () => {
    const md = '::::cards\n:::card\n1\n::::';
    const cards = blockOf(md);
    const inner = cards.children[0] as typeof cards;

    const error = errorFrom(() => readCard(inner, 'a.md', md));

    expect(error.reason).toBe(
      'The "card" block is never closed. Close it with ::: on its own line.',
    );
    expect(position(error)).toEqual([2, 1]);
  });
});

describe('readCards', () => {
  const cardsOf = (md: string) => readCards(blockOf(md), 'a.md', md);

  it('reads every card, in order', () => {
    const md = '::::cards\n:::card{name="A"}\n1\n:::\n:::card{name="B" code="b()"}\n2\n3\n:::\n::::';

    const block = cardsOf(md);

    expect(block.kind).toBe('cards');
    expect(block.cards).toEqual([
      { values: ['1'], name: 'A' },
      { values: ['2', '3'], name: 'B', code: 'b()' },
    ]);
  });

  it('rejects a cards block with no card, at the block', () => {
    const error = errorFrom(() => cardsOf('::::cards\n::::'));

    expect(error.reason).toBe('A cards block needs at least one card.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects anything but cards inside, at that thing', () => {
    const error = errorFrom(() => cardsOf('::::cards\nTexto solto.\n::::'));

    expect(error.reason).toBe('A cards block can hold only card blocks.');
    expect(position(error)).toEqual([2, 1]);
  });

  it('rejects a setting that cards blocks do not have', () => {
    const error = errorFrom(() => cardsOf('::::cards{gap="1"}\n:::card\n1\n:::\n::::'));

    expect(error.reason).toBe(
      'The setting "gap" is not allowed in a "cards" block. This block has no settings.',
    );
  });

  it('rejects a cards block that is never closed', () => {
    const error = errorFrom(() => cardsOf('::::cards\n:::card\n1\n:::'));

    expect(error.reason).toBe(
      'The "cards" block is never closed. Close it with ::: on its own line.',
    );
  });
});

describe('readOutput', () => {
  const outputOf = (md: string) => readOutput(blockOf(md), 'a.md', md);

  it('reads one line per line, exactly as written', () => {
    expect(outputOf(':::output\nOlá, mundo!\nNível: 3\n:::')).toEqual({
      kind: 'output',
      lines: ['Olá, mundo!', 'Nível: 3'],
    });
  });

  it('does not read the lines as Markdown', () => {
    expect(outputOf(':::output\n* item\n**forte**\n    recuo\n:::').lines).toEqual([
      '* item',
      '**forte**',
      '    recuo',
    ]);
  });

  it('keeps a blank line between two lines', () => {
    expect(outputOf(':::output\nBom dia!\n\nAté amanhã!\n:::').lines).toEqual([
      'Bom dia!',
      '',
      'Até amanhã!',
    ]);
  });

  it('ignores blank lines right after the opening marker and right before the closing one', () => {
    expect(outputOf(':::output\n\nOi\n\n:::').lines).toEqual(['Oi']);
  });

  it('accepts Windows line endings', () => {
    expect(outputOf(':::output\r\nOi\r\nTchau\r\n:::').lines).toEqual(['Oi', 'Tchau']);
  });

  it('accepts exactly 12 lines', () => {
    const twelve = Array.from({ length: 12 }, (_, index) => `linha ${index + 1}`);

    expect(outputOf(`:::output\n${twelve.join('\n')}\n:::`).lines).toHaveLength(12);
  });

  it('rejects more than 12 lines, and says how many there are', () => {
    const thirteen = Array.from({ length: 13 }, (_, index) => `linha ${index + 1}`);
    const error = errorFrom(() => outputOf(`:::output\n${thirteen.join('\n')}\n:::`));

    expect(error.reason).toBe('An "output" block can have at most 12 lines, and this one has 13.');
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects an empty block, also one with only blank lines', () => {
    expect(errorFrom(() => outputOf(':::output\n:::')).reason).toBe(
      'An "output" block needs at least one line.',
    );
    expect(errorFrom(() => outputOf(':::output\n\n\n:::')).reason).toBe(
      'An "output" block needs at least one line.',
    );
  });

  it('rejects any setting', () => {
    const error = errorFrom(() => outputOf(':::output{label="x"}\nOi\n:::'));

    expect(error.reason).toBe(
      'The setting "label" is not allowed in a "output" block. This block has no settings.',
    );
  });

  it('rejects a label written in brackets', () => {
    const error = errorFrom(() => outputOf(':::output[Saída]\nOi\n:::'));

    expect(error.reason).toBe('A label ([...]) is not allowed in a "output" block.');
  });

  it('rejects a block that is never closed, at the block', () => {
    const error = errorFrom(() => outputOf(':::output\nOi'));

    expect(error.reason).toBe(
      'The "output" block is never closed. Close it with ::: on its own line.',
    );
    expect(position(error)).toEqual([1, 1]);
  });
});

describe('readMarkedBlock', () => {
  const read = (md: string) => readMarkedBlock(blockOf(md), 'a.md', md);

  it('reads an output block', () => {
    expect(read(':::output\nOi\n:::').kind).toBe('output');
  });

  it('reads a callout', () => {
    expect(read(callout('Texto.')).kind).toBe('callout');
  });

  it('reads a text block', () => {
    expect(read(':::text\nOlá.\n:::').kind).toBe('text');
  });

  it('reads a cards block', () => {
    expect(read('::::cards\n:::card\n1\n:::\n::::').kind).toBe('cards');
  });

  it('rejects a block name that is not in the catalog, at the block', () => {
    const error = errorFrom(() => read(':::banner\nTexto.\n:::'));

    expect(error.reason).toBe(
      'The block "banner" is not in the catalog. The blocks are: cards, callout, text, output.',
    );
    expect(position(error)).toEqual([1, 1]);
  });

  it('rejects a card outside a cards block', () => {
    const error = errorFrom(() => read(':::card\n1\n:::'));

    expect(error.reason).toBe('A card must be inside a cards block.');
  });
});
