// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { cssText, declarationsIn, pixelsIn } from '../../helpers/css';

const css = cssText('src/app/styles/home.css');
const declarations = (selector: string) => declarationsIn(css, selector);
const pixels = (selector: string, property: string) => pixelsIn(css, selector, property);

// Sizes from docs/specs/design/homepage.md. jsdom does no layout, so this reads the stylesheet; the
// browser tests of step 7 check the real result.
describe('homepage styles: top bar', () => {
  it('is 58 high, with the name in bold and a 4 px underline on the current tab', () => {
    expect(pixels('.home-topbar', 'height')).toBe(58);
    expect(declarations('.home-name')).toMatch(/font-weight:\s*700/);
    expect(declarations('.home-tab-current')).toMatch(/border-bottom-color:\s*var\(--accent\)/);
    expect(declarations('.home-tab-current')).toMatch(/color:\s*var\(--accent\)/);
    expect(declarations('.home-tab')).toMatch(/border-bottom:\s*4px solid transparent/);
  });

  it('puts the theme button at the right', () => {
    expect(declarations('.home-theme-button')).toMatch(/margin-left:\s*auto/);
  });
});

describe('homepage styles: left panel', () => {
  it('is 270 wide with padding 16', () => {
    expect(pixels('.home-panel', 'width')).toBe(270);
    expect(pixels('.home-panel', 'padding')).toBe(16);
  });

  it('has level names in 14 bold capitals and a 6 high progress bar', () => {
    const name = declarations('.home-level-name');
    expect(name).toMatch(/font-size:\s*14px/);
    expect(name).toMatch(/font-weight:\s*700/);
    expect(name).toMatch(/text-transform:\s*uppercase/);
    expect(pixels('.home-bar', 'height')).toBe(6);
    expect(declarations('.home-bar-fill')).toMatch(/background:\s*var\(--accent\)/);
  });

  it('has group rows with padding 8 at top and bottom and 10 at the sides', () => {
    expect(declarations('.home-group')).toMatch(/padding:\s*8px 10px/);
  });

  it('marks the chosen group: accent color, a 4 px bar on its left and a surface background', () => {
    const chosen = declarations('.home-group-current');
    expect(chosen).toMatch(/color:\s*var\(--accent\)/);
    expect(chosen).toMatch(/border-left-color:\s*var\(--accent\)/);
    expect(chosen).toMatch(/background:\s*var\(--surface\)/);
    expect(declarations('.home-group')).toMatch(/border-left:\s*4px solid transparent/);
  });
});

describe('homepage styles: path', () => {
  it('has a group title of 28', () => {
    expect(pixels('.home-group-title', 'font-size')).toBe(28);
  });

  it('puts the decks in one centered column, 28 apart', () => {
    const column = declarations('.home-decks');
    expect(column).toMatch(/flex-direction:\s*column/);
    expect(column).toMatch(/align-items:\s*center/);
    expect(pixels('.home-decks', 'gap')).toBe(28);
  });

  it('has round markers 74 wide with a 4 px border and the number in size 26', () => {
    const marker = declarations('.home-marker');
    expect(pixels('.home-marker', 'width')).toBe(74);
    expect(pixels('.home-marker', 'height')).toBe(74);
    expect(marker).toMatch(/border-radius:\s*50%/);
    expect(marker).toMatch(/border:\s*4px solid/);
    expect(pixels('.home-marker', 'font-size')).toBe(26);
    expect(marker).toMatch(/font-family:\s*var\(--font-code\)/);
  });

  it('fills a done marker with the accent and outlines the one to do next', () => {
    expect(declarations('.home-marker-done')).toMatch(/background:\s*var\(--accent\)/);
    expect(declarations('.home-marker-current')).toMatch(/border-color:\s*var\(--accent\)/);
  });
});

describe('homepage styles: footer', () => {
  it('is 13, under a line across the page', () => {
    expect(pixels('.home-footer', 'font-size')).toBe(13);
    expect(declarations('.home-footer')).toMatch(/border-top:\s*1px solid var\(--line\)/);
    expect(declarations('.home-footer')).toMatch(/font-family:\s*var\(--font-code\)/);
  });
});

// The block of a media query, so its rules are not confused with the ones outside it.
const mediaBlock = (condition: string): string => {
  const start = css.indexOf(`@media (${condition})`);
  if (start === -1) return '';
  const open = css.indexOf('{', start);
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i);
  }
  return '';
};

describe('homepage styles: phone in portrait (homepage.md)', () => {
  const narrow = mediaBlock('max-width: 700px');

  it('has a block for narrow screens', () => {
    expect(narrow).not.toBe('');
  });

  it('puts the left panel above the path, across the full width', () => {
    expect(declarationsIn(narrow, '.home-body')).toMatch(/flex-direction:\s*column/);
    const panel = declarationsIn(narrow, '.home-panel');
    expect(panel).toMatch(/width:\s*auto/);
    expect(panel).toMatch(/border-right:\s*none/);
    expect(panel).toMatch(/border-bottom:\s*1px solid var\(--line\)/);
  });

  it('lets the tabs scroll sideways instead of widening the page', () => {
    expect(declarationsIn(narrow, '.home-tabs')).toMatch(/overflow-x:\s*auto/);
  });

  it('keeps the marker size of the spec', () => {
    expect(declarationsIn(narrow, '.home-marker')).toBe('');
  });
});

describe('homepage styles: general', () => {
  it('are flat: no shadows (theme.md)', () => {
    expect(css).not.toMatch(/shadow/);
  });

  it('use no media query for the color scheme (the script chooses the theme)', () => {
    expect(css).not.toMatch(/prefers-color-scheme/);
  });
});
