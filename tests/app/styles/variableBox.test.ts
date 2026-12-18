// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { declarationsOf, pixels } from '../../helpers/css';

// Numbers from docs/specs/design/slides.md (Variable boxes). jsdom does no layout, so this reads the
// stylesheet; the browser tests of step 7 check the real result.
describe('variable box styles', () => {
  it('is a 243 by 247 cardboard box with a 6 px edge', () => {
    const box = declarationsOf('.variable-box');
    expect(pixels('.variable-box', 'width')).toBe(243);
    expect(pixels('.variable-box', 'height')).toBe(247);
    expect(box).toMatch(/background:\s*#caa267/i);
    expect(box).toMatch(/border:\s*6px solid #9f7a4a/i);
  });

  it('has a 33 by 76 tape coming down from the top', () => {
    const tape = declarationsOf('.variable-box-tape');
    expect(tape).toMatch(/background:\s*#dbd3a4/i);
    expect(pixels('.variable-box-tape', 'width')).toBe(33);
    expect(pixels('.variable-box-tape', 'height')).toBe(76);
    expect(tape).toMatch(/top:\s*0[;\s]/);
  });

  it('has the value in #24292e in both themes (box colors do not change)', () => {
    expect(declarationsOf('.variable-box-value')).toMatch(/color:\s*#24292e/i);
  });

  it('puts the name below the box, size 30, in the code font', () => {
    const name = declarationsOf('.variable-name');
    expect(pixels('.variable-name', 'font-size')).toBe(30);
    expect(name).toMatch(/font-family:\s*var\(--font-code\)/);
    expect(pixels('.variable-name', 'margin-top')).toBe(20);
  });

  it('puts 100 between the boxes of a row', () => {
    expect(pixels('.variables', 'column-gap')).toBe(100);
    expect(declarationsOf('.variables')).toMatch(/justify-content:\s*center/);
  });
});
