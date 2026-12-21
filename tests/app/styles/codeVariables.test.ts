// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { declarationsOf, pixels } from '../../helpers/css';

// Numbers from docs/specs/design/slides.md (Spacing): 120 between code and variable boxes, 30
// between boxes when beside code. jsdom does no layout, so this reads the stylesheet.
describe('code with variable boxes styles', () => {
  it('puts the boxes to the right of the code, 120 away, at the top', () => {
    const row = declarationsOf('.slide-code-row');
    expect(row).toMatch(/display:\s*flex/);
    expect(row).toMatch(/align-items:\s*flex-start/);
    expect(pixels('.slide-code-row', 'gap')).toBe(120);
  });

  it('keeps the code its own width and lets the boxes use the rest', () => {
    expect(declarationsOf('.slide-code-row .slide-code')).toMatch(/flex:\s*none/);
    expect(declarationsOf('.slide-code-variables')).toMatch(/flex:\s*1/);
    expect(declarationsOf('.slide-code-variables')).toMatch(/min-width:\s*0/);
  });

  it('puts 30 between the boxes, in one row that is scaled down from its top left when too wide', () => {
    const boxes = declarationsOf('.slide-code-boxes');
    expect(boxes).toMatch(/flex-wrap:\s*nowrap/);
    expect(boxes).toMatch(/width:\s*max-content/);
    expect(boxes).toMatch(/transform-origin:\s*top left/);
    expect(pixels('.slide-code-boxes', 'gap')).toBe(30);
  });
});
