// @vitest-environment node
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { highlightPython, initHighlighter } from '../../../src/compiler/deck/highlightCode';
import { textOfLine, textOfLines } from '../../helpers/code';

describe('highlightPython before the highlighter is started', () => {
  it('fails with a clear message', async () => {
    vi.resetModules();
    const fresh = await import('../../../src/compiler/deck/highlightCode');

    expect(() => fresh.highlightPython('x = 1')).toThrow(
      'The code highlighter is not ready. Call initHighlighter() first.',
    );
  });
});

describe('highlightPython', () => {
  beforeAll(initHighlighter);

  it('gives one entry per line', () => {
    expect(highlightPython('a = 1\nb = 2\nc = 3')).toHaveLength(3);
  });

  it('keeps the text of every line, with its indentation', () => {
    const code = 'total = 0\nfor n in [1, 2, 3]:\n    total = total + n';

    expect(textOfLines(highlightPython(code))).toEqual(code.split('\n'));
  });

  it('gives a blank line no pieces', () => {
    const lines = highlightPython('a = 1\n\nb = 2');

    expect(lines[1]).toEqual([]);
    expect(textOfLine(lines[2])).toBe('b = 2');
  });

  it('gives a keyword its light and dark colors from the GitHub themes', () => {
    const [line] = highlightPython('for n in x:');

    expect(line[0]).toEqual({ text: 'for', light: '#d73a49', dark: '#f97583' });
  });

  it('colors a number', () => {
    const [line] = highlightPython('x = 1');

    const number = line.find((token) => token.text === '1');
    expect(number).toEqual({ text: '1', light: '#005cc5', dark: '#79b8ff' });
  });

  it('colors a string', () => {
    const [line] = highlightPython('x = "olá"');

    const string = line.find((token) => token.text.includes('olá'));
    expect(string?.light).toBe('#032f62');
    expect(string?.dark).toBe('#9ecbff');
  });

  it('gives every piece a light and a dark color in the form #rrggbb', () => {
    const lines = highlightPython('def f(a):\n    return f"{a}" # fim');

    for (const token of lines.flat()) {
      expect(token.light).toMatch(/^#[0-9a-f]{6}$/);
      expect(token.dark).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  it('can be started more than once', async () => {
    await initHighlighter();
    await initHighlighter();

    expect(highlightPython('x = 1')).toHaveLength(1);
  });
});
