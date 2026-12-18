import { readFileSync } from 'node:fs';

// A stylesheet without its comments. jsdom does no layout, so tests of looks read this text
// (the browser tests of step 7 check the real result).
export function cssText(path: string): string {
  return readFileSync(path, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
}

// The declarations of the first rule whose selector list contains exactly this selector, or ''.
export function declarationsIn(css: string, selector: string): string {
  const rules = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)];
  const rule = rules.find(([, selectors]) =>
    selectors
      .split(',')
      .map((part) => part.trim())
      .includes(selector),
  );
  return rule ? rule[2] : '';
}

// A pixel value of a property in a rule, or NaN.
export function pixelsIn(css: string, selector: string, property: string): number {
  const match = declarationsIn(css, selector).match(
    new RegExp(`(?:^|[;\\s])${property}:\\s*(\\d+)px`),
  );
  return match ? Number(match[1]) : Number.NaN;
}

// The slide stylesheet.
export const slideCss = cssText('src/app/styles/slides.css');

export const declarationsOf = (selector: string) => declarationsIn(slideCss, selector);

// A pixel value of a property in a slide rule, e.g. pixels('.slide-title', 'font-size') is 40.
export const pixels = (selector: string, property: string) =>
  pixelsIn(slideCss, selector, property);
