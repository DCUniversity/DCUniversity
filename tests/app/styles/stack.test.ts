// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { declarationsOf, pixels } from '../../helpers/css';

const themeCss = readFileSync('src/app/styles/theme.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

// Numbers from docs/specs/design/slides.md (Call stack). jsdom does no layout, so this reads the
// stylesheet; the browser tests of step 7 check the real result.
describe('call stack styles', () => {
  it('piles 520 wide frames, centered, 8 apart', () => {
    expect(pixels('.stack-frame', 'width')).toBe(520);
    expect(pixels('.stack', 'gap')).toBe(8);
    const stack = declarationsOf('.stack');
    expect(stack).toMatch(/flex-direction:\s*column/);
    expect(stack).toMatch(/align-items:\s*center/);
  });

  it('scales a too tall stack from its top center', () => {
    expect(declarationsOf('.stack')).toMatch(/transform-origin:\s*top center/);
  });

  it('has the surface background, a 4 px line border and corner radius 8', () => {
    const frame = declarationsOf('.stack-frame');
    expect(frame).toMatch(/background:\s*var\(--surface\)/);
    expect(frame).toMatch(/border:\s*4px solid var\(--line\)/);
    expect(pixels('.stack-frame', 'border-radius')).toBe(8);
  });

  it('has padding 14 at top and bottom and 26 at the sides', () => {
    expect(declarationsOf('.stack-frame')).toMatch(/padding:\s*14px 26px/);
  });

  it('gives the top frame an accent border', () => {
    expect(declarationsOf('.stack-frame-top')).toMatch(/border-color:\s*var\(--accent\)/);
  });

  it('draws the function name in the function color and the variables as size 28 lines of 42', () => {
    expect(declarationsOf('.stack-frame-name')).toMatch(/color:\s*var\(--function\)/);
    expect(pixels('.stack-frame-name', 'font-size')).toBe(28);
    expect(pixels('.stack-line', 'font-size')).toBe(28);
    expect(pixels('.stack-line', 'line-height')).toBe(42);
    expect(declarationsOf('.stack-line')).toMatch(/font-family:\s*var\(--font-code\)/);
  });
});

describe('function color', () => {
  it('is #6f42c1 in light and #b392f0 in dark (theme.md)', () => {
    expect(themeCss).toMatch(/:root\s*\{[^}]*--function:\s*#6f42c1/);
    expect(themeCss).toMatch(/:root\[data-theme=['"]dark['"]\]\s*\{[^}]*--function:\s*#b392f0/);
  });
});
