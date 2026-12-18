// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { declarationsOf, slideCss } from '../../helpers/css';

const themeCss = readFileSync('src/app/styles/theme.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

// The theme is chosen by script (data-theme on the page), not by the media query alone, so the
// theme button can override the computer's setting.
describe('theme styles', () => {
  it('do not read the computer setting in CSS (the script does)', () => {
    expect(themeCss).not.toMatch(/prefers-color-scheme/);
    expect(slideCss).not.toMatch(/prefers-color-scheme/);
  });

  it('keep the dark colors under data-theme="dark"', () => {
    expect(themeCss).toMatch(/:root\[data-theme=['"]dark['"]\]\s*\{[^}]*--background:\s*#24292e/);
  });

  it('keep the light colors as the default', () => {
    expect(themeCss).toMatch(/:root\s*\{[^}]*--background:\s*#ffffff/);
  });

  it('use the dark color of a code piece in the dark theme', () => {
    expect(slideCss).toMatch(
      /:root\[data-theme=['"]dark['"]\]\s+\.token\s*\{[^}]*color:\s*var\(--dark\)/,
    );
    expect(declarationsOf('.token')).toMatch(/color:\s*var\(--light\)/);
  });
});
