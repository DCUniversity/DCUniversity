// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { declarationsOf } from '../../helpers/css';

// jsdom does no layout or selection, so this reads the stylesheet. The browser tests of step 7
// check the real behavior. Rule (interactions.md): only code can be selected.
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
