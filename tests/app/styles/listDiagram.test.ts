// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { declarationsOf, pixels } from '../../helpers/css';

// Numbers from docs/specs/design/slides.md (List diagram). jsdom does no layout, so this reads the
// stylesheet; the browser tests of step 7 check the real result.
describe('list diagram styles', () => {
  it('has 96 by 96 cells (wider when the value needs it), 6 apart', () => {
    expect(pixels('.list-cell', 'min-width')).toBe(96);
    expect(pixels('.list-cell', 'min-height')).toBe(96);
    expect(pixels('.list-row', 'gap')).toBe(6);
  });

  it('has corner radius 8, the surface background and a 4 px line border', () => {
    const cell = declarationsOf('.list-cell');
    expect(pixels('.list-cell', 'border-radius')).toBe(8);
    expect(cell).toMatch(/background:\s*var\(--surface\)/);
    expect(cell).toMatch(/border:\s*4px solid var\(--line\)/);
  });

  it('has 12 padding at the sides of a cell and the value at size 32 in the code font', () => {
    expect(declarationsOf('.list-cell')).toMatch(/padding:\s*0 12px/);
    expect(pixels('.list-value', 'font-size')).toBe(32);
    expect(declarationsOf('.list-value')).toMatch(/font-family:\s*var\(--font-code\)/);
  });

  it('puts the index below each cell at size 20', () => {
    expect(pixels('.list-index', 'font-size')).toBe(20);
    expect(declarationsOf('.list-index')).toMatch(/font-family:\s*var\(--font-code\)/);
  });

  it('gives a marked cell an accent border', () => {
    expect(declarationsOf('.list-cell-marked')).toMatch(/border-color:\s*var\(--accent\)/);
  });

  it('draws a nested list as smaller cells, 60 by 60', () => {
    expect(pixels('.list-cell-nested', 'min-width')).toBe(60);
    expect(pixels('.list-cell-nested', 'min-height')).toBe(60);
  });

  it('keeps 30 between the name and the cells, and the name in the accent color', () => {
    expect(pixels('.list-diagram-name', 'margin-bottom')).toBe(30);
    expect(declarationsOf('.list-diagram-name')).toMatch(/color:\s*var\(--accent\)/);
  });

  it('centers the row of cells', () => {
    expect(declarationsOf('.list-diagram')).toMatch(/align-items:\s*center/);
    expect(declarationsOf('.list-row')).toMatch(/justify-content:\s*center/);
  });
});
