// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// jsdom does no layout or selection, so this reads the stylesheet. The browser tests of step 7
// check the real behavior. Rule (interactions.md): only code can be selected.
const css = readFileSync('src/app/styles/slides.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

// The declarations of the first rule whose selector list contains exactly this selector.
function declarationsOf(selector: string): string {
  const rules = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)];
  const rule = rules.find(([, selectors]) =>
    selectors
      .split(',')
      .map((part) => part.trim())
      .includes(selector),
  );
  return rule ? rule[2] : '';
}

describe('text selection', () => {
  it('is off for the whole slide frame', () => {
    expect(declarationsOf('.slide-frame')).toMatch(/user-select:\s*none/);
  });

  it('is on for code blocks and large code', () => {
    expect(declarationsOf('.slide-code')).toMatch(/user-select:\s*text/);
    expect(declarationsOf('.slide-large')).toMatch(/user-select:\s*text/);
  });

  it('is off for the line numbers, so copying code does not copy them', () => {
    expect(declarationsOf('.slide-code-number')).toMatch(/user-select:\s*none/);
  });
});
