// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { declarationsOf, pixels } from '../../helpers/css';

// Numbers from docs/specs/design/slides.md, Control icons. jsdom does no layout, so this reads the
// stylesheet; the browser tests of step 7 check the real result.
describe('control bar styles', () => {
  it('sits at the bottom right: 40 from the right edge, top at 680', () => {
    expect(declarationsOf('.control-bar')).toMatch(/position:\s*absolute/);
    expect(pixels('.control-bar', 'right')).toBe(40);
    expect(pixels('.control-bar', 'top')).toBe(680);
  });

  it('has corner radius 14, padding 6 at top and bottom and 10 at the sides, 10 between icons', () => {
    expect(pixels('.control-bar', 'border-radius')).toBe(14);
    expect(declarationsOf('.control-bar')).toMatch(/padding:\s*6px 10px/);
    expect(pixels('.control-bar', 'gap')).toBe(10);
  });

  it('is partly transparent and blurs what is behind it by 10', () => {
    const rule = declarationsOf('.control-bar');
    expect(rule).toMatch(/background:[^;]*\d+%/);
    expect(rule).toMatch(/backdrop-filter:\s*blur\(10px\)/);
  });

  it('has 68 by 68 buttons with a 36 icon, in the body color', () => {
    const button = declarationsOf('.control-button');
    expect(pixels('.control-button', 'width')).toBe(68);
    expect(pixels('.control-button', 'height')).toBe(68);
    expect(button).toMatch(/color:\s*var\(--body\)/);
    expect(declarationsOf('.control-button svg')).toMatch(/width:\s*36px/);
    expect(declarationsOf('.control-button svg')).toMatch(/height:\s*36px/);
  });

  it('shows the pointing hand over the buttons', () => {
    expect(declarationsOf('.control-button')).toMatch(/cursor:\s*pointer/);
  });

  it('fades out when idle, but stays usable by keyboard focus', () => {
    expect(declarationsOf('.control-bar-idle')).toMatch(/opacity:\s*0/);
    expect(declarationsOf('.control-bar-idle:focus-within')).toMatch(/opacity:\s*1/);
  });

  it('shows a keyboard focus ring', () => {
    expect(declarationsOf('.control-button:focus-visible')).toMatch(/outline:\s*3px solid var\(--accent\)/);
  });
});
