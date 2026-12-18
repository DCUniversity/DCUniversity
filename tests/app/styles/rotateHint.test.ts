// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { declarationsIn, slideCss } from '../../helpers/css';

// The block of the media query for a phone in portrait.
const start = slideCss.indexOf('@media (orientation: portrait) and (max-width: 700px)');
const open = slideCss.indexOf('{', start);
let depth = 0;
let end = open;
for (let i = open; i < slideCss.length; i++) {
  if (slideCss[i] === '{') depth++;
  if (slideCss[i] === '}' && --depth === 0) {
    end = i;
    break;
  }
}
const portrait = start === -1 ? '' : slideCss.slice(open + 1, end);

describe('rotate hint styles (homepage.md, phone in portrait)', () => {
  it('is hidden by default, so desktop and landscape never see it', () => {
    expect(declarationsIn(slideCss, '.rotate-hint')).toMatch(/display:\s*none/);
  });

  it('is shown only on a narrow screen in portrait', () => {
    expect(portrait).not.toBe('');
    expect(declarationsIn(portrait, '.rotate-hint')).toMatch(/display:\s*block/);
  });

  it('stays at the top of the window, outside the scaled stage, in the theme colors', () => {
    const hint = declarationsIn(portrait, '.rotate-hint');
    expect(hint).toMatch(/position:\s*absolute/);
    expect(hint).toMatch(/top:\s*16px/);
    expect(hint).toMatch(/color:\s*var\(--body\)/);
  });
});
