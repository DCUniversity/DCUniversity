import type { ExerciseBlock, ExerciseDocument, Run } from '../../types/exercise';
import type { ExerciseTheme } from '../../types/exerciseFile.ts';
import { highlightPython } from '../deck/highlightCode.ts';

// The look of the PDF, from docs/specs/content/exercises-pdf.md (colors estimated from the sample).
// The margins and the footer are set by the PDF step, not here.
const STYLE = `
  * { box-sizing: border-box; }
  html, body { margin: 0; }
  body {
    font-family: "Open Sans", sans-serif;
    font-size: 11pt;
    line-height: 1.55;
    color: #1a1a1a;
  }
  .problem + .problem { break-before: page; }
  h1, h2, h3 { font-family: "Open Sans", sans-serif; font-weight: 600; break-after: avoid; }
  h1 { color: #006b7d; font-size: 21pt; text-align: center; margin: 0 0 11mm; }
  h2 { color: #006b7d; font-size: 16pt; margin: 8mm 0 2mm; }
  h3 { font-size: 12.5pt; margin: 4mm 0 1.5mm; }
  p { margin: 0 0 4mm; }
  .io { margin: 0 0 1.5mm 10mm; }
  code, pre { font-family: "JetBrains Mono", monospace; }
  code { font-size: 9.5pt; }
  pre { margin: 0 0 4mm; font-size: 9.5pt; line-height: 1.5; white-space: pre-wrap; }
  pre.out { margin-left: 10mm; }
  pre.code { background: #f5f5f5; border-radius: 2mm; padding: 3mm 4mm; }
  ol, ul { margin: 0 0 4mm; padding-left: 7mm; }
  li { margin-bottom: 2mm; }
  ul.check { list-style: none; padding-left: 1mm; }
  ul.check li::before {
    content: "";
    display: inline-block;
    width: 2.6mm;
    height: 2.6mm;
    border: 0.3mm solid #1a1a1a;
    margin-right: 3mm;
    vertical-align: -0.2mm;
  }
  table { border-collapse: collapse; margin: 0 0 4mm; }
  th, td { border: 0.25mm solid #b0b0b0; padding: 1.5mm 3mm; text-align: left; }
  th { font-weight: 700; }
`;

// The dark PDF: the colors of the site's dark theme (docs/specs/content/exercises-pdf.md). The dark
// PDF is printed with no side margins (makePdf), so the body is padded by the same 17 mm instead.
const DARK_STYLE = `
  html { background: #24292e; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { color: #d1d5da; padding: 0 17mm; }
  h1, h2 { color: #f97583; }
  h3, strong { color: #e1e4e8; }
  pre, code { color: #e1e4e8; }
  pre.code { background: #2f363d; }
  ul.check li::before { border-color: #d1d5da; }
  th, td { border-color: #444d56; }
`;

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

function escape(text: string): string {
  return text.replace(/[&<>"]/g, (character) => ESCAPES[character]);
}

// One piece of text with its marks, nested in a fixed order: bold, italic, code.
function renderRun(run: Run): string {
  let out = escape(run.text);
  if (run.code) out = `<code>${out}</code>`;
  if (run.italic) out = `<em>${out}</em>`;
  if (run.bold) out = `<strong>${out}</strong>`;
  return out;
}

const renderRuns = (runs: Run[]): string => runs.map(renderRun).join('');

// The lines "Entrada:" and "Saída:" of an example start with a bold label.
function isExampleLine(runs: Run[]): boolean {
  return runs[0]?.bold === true && /^(Entrada|Saída):/.test(runs[0].text);
}

// A python block, colored with the slides' highlighter, in the colors of the PDF's theme.
function renderPython(text: string, theme: ExerciseTheme): string {
  const lines = highlightPython(text).map((line) =>
    line.map((piece) => `<span style="color:${piece[theme]}">${escape(piece.text)}</span>`).join(''),
  );
  return `<pre class="code">${lines.join('\n')}</pre>`;
}

interface RenderState {
  section: string;
  afterExampleLine: boolean;
  theme: ExerciseTheme;
}

function renderBlock(block: ExerciseBlock, state: RenderState): string {
  const afterExampleLine = state.afterExampleLine;
  state.afterExampleLine = false;
  switch (block.kind) {
    case 'heading':
      if (block.level === 2) state.section = block.text;
      return `<h${block.level}>${escape(block.text)}</h${block.level}>`;
    case 'paragraph':
      if (isExampleLine(block.runs)) {
        state.afterExampleLine = true;
        return `<p class="io">${renderRuns(block.runs)}</p>`;
      }
      return `<p>${renderRuns(block.runs)}</p>`;
    case 'list': {
      const tag = block.ordered ? 'ol' : 'ul';
      const attribute = !block.ordered && state.section === 'Antes de enviar' ? ' class="check"' : '';
      const items = block.items.map((item) => `<li>${renderRuns(item)}</li>`).join('');
      return `<${tag}${attribute}>${items}</${tag}>`;
    }
    case 'code':
      if (block.language === 'python') return renderPython(block.text, state.theme);
      return `<pre class="${afterExampleLine ? 'out' : 'plain'}">${escape(block.text)}</pre>`;
    case 'table': {
      const head = block.header.map((cell) => `<th>${renderRuns(cell)}</th>`).join('');
      const body = block.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${renderRuns(cell)}</td>`).join('')}</tr>`)
        .join('');
      return `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
    }
  }
}

// The page that the PDF is printed from: every problem in its own section. `fontCss` holds the
// @font-face rules; `theme` (light by default) picks the colors. initHighlighter() must have
// finished first when a problem has python code.
export function renderExerciseHtml(
  document: ExerciseDocument,
  { title, fontCss, theme = 'light' }: { title: string; fontCss: string; theme?: ExerciseTheme },
): string {
  const problems = document.problems.map((problem) => {
    const state: RenderState = { section: '', afterExampleLine: false, theme };
    const blocks = problem.blocks.map((block) => renderBlock(block, state)).join('\n');
    return `<section class="problem">\n<h1>${escape(problem.title)}</h1>\n${blocks}\n</section>`;
  });
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>${escape(title)}</title>
<style>${fontCss}${STYLE}${theme === 'dark' ? DARK_STYLE : ''}</style>
</head>
<body>
${problems.join('\n')}
</body>
</html>
`;
}
