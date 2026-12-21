import type { Kind } from './report';

// What the browser reports for the slide on screen: one entry per offending element.
export interface Raw {
  kind: Kind;
  element: string;
  px: number;
}

// Runs inside the page (Playwright's page.evaluate), so it must not use anything from outside.
// Measures the slide on screen against the rules of docs/specs/code/overflow-check.md.
export function measureOverflow(tolerance: number): Raw[] {
  const stage = document.querySelector('.slide-stage');
  if (!stage) return [];
  const box = stage.getBoundingClientRect();
  const footer = document.querySelector('.slide-footer');
  const footerBox = footer?.getBoundingClientRect();

  const label = (el: Element): string => {
    let named: Element | null = el;
    while (named && named !== stage && !(named.getAttribute('class') ?? '').trim()) {
      named = named.parentElement;
    }
    const cls = ((named ?? el).getAttribute('class') ?? '').trim().split(/\s+/)[0];
    const text = (el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, 30);
    return `${cls ? '.' + cls : el.tagName.toLowerCase()}${text ? ` "${text}"` : ''}`;
  };

  const found = new Map<string, Raw>();
  const add = (kind: Kind, element: string, px: number) => {
    const key = `${kind}|${element}`;
    const before = found.get(key);
    if (!before || px > before.px) found.set(key, { kind, element, px });
  };

  for (const el of stage.querySelectorAll('*')) {
    if (footer && (el === footer || footer.contains(el))) continue;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
      continue;
    }
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) continue;

    // Content that is cut off or scrolls inside its own box.
    const clipped = style.overflowX !== 'visible' || style.overflowY !== 'visible';
    if (clipped) {
      const extra = Math.max(el.scrollHeight - el.clientHeight, el.scrollWidth - el.clientWidth);
      if (extra > tolerance) add('scrolls', label(el), extra);
    }

    // Only the leaves are measured: a container can be larger than what it shows.
    if (el.children.length > 0) continue;
    const outside = Math.max(
      box.left - rect.left,
      rect.right - box.right,
      box.top - rect.top,
      rect.bottom - box.bottom,
    );
    if (outside > tolerance) add('outside', label(el), outside);
    if (footerBox) {
      const across = Math.min(rect.right, footerBox.right) - Math.max(rect.left, footerBox.left);
      const down = Math.min(rect.bottom, footerBox.bottom) - Math.max(rect.top, footerBox.top);
      if (across > tolerance && down > tolerance) add('footer', label(el), down);
    }
  }
  return [...found.values()];
}
