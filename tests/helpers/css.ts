import { readFileSync } from 'node:fs';

// The slide stylesheet without its comments. jsdom does no layout, so tests of looks read this text
// (the browser tests of step 7 check the real result).
export const slideCss = readFileSync('src/app/styles/slides.css', 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
);

// The declarations of the first rule whose selector list contains exactly this selector, or ''.
export function declarationsOf(selector: string): string {
  const rules = [...slideCss.matchAll(/([^{}]+)\{([^}]*)\}/g)];
  const rule = rules.find(([, selectors]) =>
    selectors
      .split(',')
      .map((part) => part.trim())
      .includes(selector),
  );
  return rule ? rule[2] : '';
}

// A pixel value of a property in a rule, e.g. pixels('.slide-title', 'font-size') is 40.
export function pixels(selector: string, property: string): number {
  const match = declarationsOf(selector).match(new RegExp(`(?:^|[;\\s])${property}:\\s*(\\d+)px`));
  return match ? Number(match[1]) : Number.NaN;
}
