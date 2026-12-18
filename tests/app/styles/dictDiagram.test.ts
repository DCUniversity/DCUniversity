// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { declarationsOf, pixels } from '../../helpers/css';

// Numbers from docs/specs/design/slides.md (Dictionary). jsdom does no layout, so this reads the
// stylesheet; the browser tests of step 7 check the real result.
describe('dictionary styles', () => {
  it('has two columns of cells 220 wide, 6 apart, each column as wide as its widest cell', () => {
    expect(pixels('.dict-cell', 'min-width')).toBe(220);
    expect(pixels('.dict-rows', 'gap')).toBe(6);
    const rows = declarationsOf('.dict-rows');
    expect(rows).toMatch(/display:\s*grid/);
    expect(rows).toMatch(/grid-template-columns:\s*auto auto/);
    expect(declarationsOf('.dict-row')).toMatch(/display:\s*contents/);
  });

  it('has the surface background, corner radius 8, cell padding 16 and value size 32', () => {
    const cell = declarationsOf('.dict-cell');
    expect(cell).toMatch(/background:\s*var\(--surface\)/);
    expect(pixels('.dict-cell', 'border-radius')).toBe(8);
    expect(cell).toMatch(/padding:\s*16px/);
    expect(pixels('.dict-text', 'font-size')).toBe(32);
    expect(declarationsOf('.dict-text')).toMatch(/font-family:\s*var\(--font-code\)/);
  });

  it('gives a marked row a 4 px accent border on both cells, and keeps the space when not marked', () => {
    expect(declarationsOf('.dict-cell')).toMatch(/border:\s*4px solid transparent/);
    expect(declarationsOf('.dict-cell-marked')).toMatch(/border-color:\s*var\(--accent\)/);
  });

  it('keeps 30 between the name and the columns, and the name in the accent color', () => {
    expect(declarationsOf('.dict-diagram-name')).toMatch(/margin-bottom:\s*30px/);
    expect(declarationsOf('.dict-diagram-name')).toMatch(/color:\s*var\(--accent\)/);
  });

  it('is centered', () => {
    expect(declarationsOf('.dict-diagram')).toMatch(/align-items:\s*center/);
  });
});
