// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { fontCss } from '../../../src/compiler/exercises/fontCss';

describe('fontCss', () => {
  const css = fontCss();

  it('holds a rule for each face used by the PDF: four of Open Sans and one of JetBrains Mono', () => {
    expect(css.match(/@font-face/g)).toHaveLength(5);
    expect(css.match(/font-family:\s*"Open Sans"/g)).toHaveLength(4);
    expect(css.match(/font-family:\s*"JetBrains Mono"/g)).toHaveLength(1);
  });

  it('embeds the fonts in the css, so the page needs no files or network', () => {
    expect(css.match(/url\(data:font\/woff2;base64,[A-Za-z0-9+/=]+\)/g)).toHaveLength(5);
    expect(css).not.toMatch(/url\((?!data:)/);
  });

  it('covers the weights and styles of the page: 400 normal and italic, 600 and 700 normal', () => {
    expect(css).toMatch(/font-weight:\s*400;\s*font-style:\s*italic/);
    expect(css).toMatch(/font-weight:\s*600;\s*font-style:\s*normal/);
    expect(css).toMatch(/font-weight:\s*700;\s*font-style:\s*normal/);
  });
});
