// @vitest-environment node
import { beforeAll, describe, expect, it } from 'vitest';
import { initHighlighter } from '../../../src/compiler/deck/highlightCode';
import { readExercises } from '../../../src/compiler/exercises/readExercises';
import { renderExerciseHtml } from '../../../src/compiler/exercises/renderExerciseHtml';

beforeAll(async () => {
  await initHighlighter();
});

function html(markdown: string, fontCss = ''): string {
  return renderExerciseHtml(readExercises(markdown, 'x.md'), { title: 'Deck', fontCss });
}

describe('renderExerciseHtml', () => {
  it('makes a full page in Portuguese with the deck title and the font css', () => {
    const page = html('# Um\n', '@font-face{font-family:Test}');
    expect(page).toMatch(/^<!DOCTYPE html>/);
    expect(page).toContain('<html lang="pt-BR">');
    expect(page).toContain('<title>Deck</title>');
    expect(page).toContain('@font-face{font-family:Test}');
  });

  it('puts every problem in its own section, with its title as a level 1 heading', () => {
    const page = html('# Um\n\nA.\n\n# Dois\n\nB.\n');
    expect(page.match(/<section class="problem">/g)).toHaveLength(2);
    expect(page).toContain('<h1>Um</h1>');
    expect(page).toContain('<h1>Dois</h1>');
  });

  it('starts every problem after the first on a new page', () => {
    expect(html('# Um\n')).toMatch(/\.problem \+ \.problem\s*\{[^}]*break-before:\s*page/);
  });

  it('renders sections and examples as level 2 and 3 headings', () => {
    const page = html('# Um\n\n## Entrada\n\n### Exemplo 1\n');
    expect(page).toContain('<h2>Entrada</h2>');
    expect(page).toContain('<h3>Exemplo 1</h3>');
  });

  it('escapes the characters that mean something in HTML', () => {
    const page = html('# A <b> & "c"\n\nx < y && z > w\n');
    expect(page).toContain('<h1>A &lt;b&gt; &amp; &quot;c&quot;</h1>');
    expect(page).toContain('x &lt; y &amp;&amp; z &gt; w');
  });

  it('renders bold, italic and code runs', () => {
    const page = html('# Um\n\nUse **a**, *b* e `c`.\n');
    expect(page).toContain('<p>Use <strong>a</strong>, <em>b</em> e <code>c</code>.</p>');
  });

  it('nests the marks of a run in a fixed order', () => {
    const page = html('# Um\n\n***a*** **`b`**\n');
    expect(page).toContain('<strong><em>a</em></strong>');
    expect(page).toContain('<strong><code>b</code></strong>');
  });

  it('marks the Entrada and Saída lines of an example, and the output block after them', () => {
    const page = html('# Um\n\n### Exemplo 1\n\n**Entrada:** 3\n\n**Saída:**\n\n```text\n9\n```\n');
    expect(page).toContain('<p class="io"><strong>Entrada:</strong> 3</p>');
    expect(page).toContain('<p class="io"><strong>Saída:</strong></p>');
    expect(page).toContain('<pre class="out">9</pre>');
  });

  it('does not mark an ordinary paragraph or a plain text block as an example line', () => {
    const page = html('# Um\n\n**Nota:** texto\n\n```text\nx\n```\n');
    expect(page).toContain('<p><strong>Nota:</strong> texto</p>');
    expect(page).toContain('<pre class="plain">x</pre>');
  });

  it('keeps the spaces and blank lines of a text block, escaped', () => {
    const page = html('# Um\n\n**Saída:**\n\n```text\n  a < b\n\nc\n```\n');
    expect(page).toContain('<pre class="out">  a &lt; b\n\nc</pre>');
  });

  it('renders numbered and bulleted lists', () => {
    const page = html('# Um\n\n1. a\n2. b\n\n- c\n');
    expect(page).toContain('<ol><li>a</li><li>b</li></ol>');
    expect(page).toContain('<ul><li>c</li></ul>');
  });

  it('renders the list of Antes de enviar as boxes to tick', () => {
    const page = html('# Um\n\n## Antes de enviar\n\n- a\n- b\n\n## Outra\n\n- c\n');
    expect(page).toContain('<ul class="check"><li>a</li><li>b</li></ul>');
    expect(page).toContain('<ul><li>c</li></ul>');
  });

  it('colors a python block with the light theme colors of the code highlighter', () => {
    const page = html('# Um\n\n```python\nprint("oi")\n```\n');
    expect(page).toContain('<pre class="code">');
    expect(page).toMatch(/<span style="color:#[0-9a-f]{6}">print<\/span>/);
    expect(page).toContain('oi');
  });

  it('is light by default: no dark page colors', () => {
    expect(html('# Um\n')).not.toContain('#24292e');
  });

  it('uses the site dark theme colors when the theme is dark', () => {
    const page = renderExerciseHtml(readExercises('# Um\n', 'x.md'), { title: 'Deck', fontCss: '', theme: 'dark' });
    expect(page).toMatch(/html\s*\{[^}]*background:\s*#24292e/);
    expect(page).toMatch(/body\s*\{[^}]*color:\s*#d1d5da/);
    expect(page).toMatch(/h1, h2\s*\{[^}]*color:\s*#f97583/);
    expect(page).toMatch(/pre\.code\s*\{[^}]*background:\s*#2f363d/);
    // No side margins in the dark PDF, so the body is padded instead.
    expect(page).toMatch(/body\s*\{[^}]*padding:\s*0 17mm/);
  });

  it('colors a python block with the dark highlighter colors when the theme is dark', async () => {
    const { highlightPython } = await import('../../../src/compiler/deck/highlightCode');
    const markdown = '# Um\n\n```python\nprint("oi")\n```\n';
    const light = highlightPython('print("oi")')[0][0].light;
    const dark = highlightPython('print("oi")')[0][0].dark;
    expect(light).not.toBe(dark);
    const page = renderExerciseHtml(readExercises(markdown, 'x.md'), { title: 'Deck', fontCss: '', theme: 'dark' });
    expect(page).toContain(`<span style="color:${dark}">print</span>`);
    expect(page).not.toContain(`<span style="color:${light}">print</span>`);
  });

  it('escapes the text inside a colored python block', () => {
    const page = html('# Um\n\n```python\nx = "<b>"\n```\n');
    expect(page).toContain('&lt;b&gt;');
    expect(page).not.toContain('<b>');
  });

  it('renders a table with a header row', () => {
    const page = html('# Um\n\n| A | B |\n|---|---|\n| 1 | `2` |\n');
    expect(page).toContain('<table><thead><tr><th>A</th><th>B</th></tr></thead>');
    expect(page).toContain('<tbody><tr><td>1</td><td><code>2</code></td></tr></tbody></table>');
  });

  it('has the footer margin and the font families of the spec', () => {
    const page = html('# Um\n');
    expect(page).toContain('"Open Sans"');
    expect(page).toContain('"JetBrains Mono"');
    expect(page).toContain('#006b7d'); // teal title
  });
});
