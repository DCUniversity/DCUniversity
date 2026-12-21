// Groups and prints what the overflow scan found (docs/specs/code/overflow-check.md).

export type Kind = 'outside' | 'footer' | 'scrolls';

// One thing found at one step of one slide.
export interface Finding {
  deck: string; // subject/level/group/file
  slide: number;
  step: number; // 0 is the slide before any click
  kind: Kind;
  element: string;
  px: number;
}

// The same element on consecutive steps, as one line.
export interface Group {
  deck: string;
  slide: number;
  kind: Kind;
  element: string;
  px: number; // the largest
  firstStep: number;
  lastStep: number;
}

export interface Totals {
  decks: number;
  slides: number;
}

export interface ScanError {
  deck: string;
  reason: string;
}

const KIND_TEXT: Record<Kind, string> = {
  outside: 'outside the slide',
  footer: 'into the footer',
  scrolls: 'hidden or scrolling',
};

export function groupFindings(findings: Finding[]): Group[] {
  const sorted = [...findings].sort(
    (a, b) =>
      a.deck.localeCompare(b.deck) ||
      a.slide - b.slide ||
      a.kind.localeCompare(b.kind) ||
      a.element.localeCompare(b.element) ||
      a.step - b.step,
  );
  const groups: Group[] = [];
  for (const f of sorted) {
    const last = groups[groups.length - 1];
    if (
      last &&
      last.deck === f.deck &&
      last.slide === f.slide &&
      last.kind === f.kind &&
      last.element === f.element &&
      f.step === last.lastStep + 1
    ) {
      last.lastStep = f.step;
      last.px = Math.max(last.px, f.px);
    } else {
      groups.push({
        deck: f.deck,
        slide: f.slide,
        kind: f.kind,
        element: f.element,
        px: f.px,
        firstStep: f.step,
        lastStep: f.step,
      });
    }
  }
  return groups.sort(
    (a, b) => a.deck.localeCompare(b.deck) || a.slide - b.slide || a.firstStep - b.firstStep,
  );
}

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

export function formatReport(groups: Group[], totals: Totals, errors: ScanError[] = []): string {
  const withProblems = [...new Set(groups.map((g) => g.deck))];
  const lines = [
    '# Overflow report',
    '',
    `Scanned ${plural(totals.decks, 'deck')} and ${plural(totals.slides, 'slide')}.`,
  ];
  if (groups.length === 0 && errors.length === 0) lines.push('', 'No overflow found.');
  if (groups.length > 0) lines.push(`${plural(withProblems.length, 'deck')} with overflow.`);
  for (const deck of withProblems) {
    lines.push('', `## ${deck}`);
    for (const g of groups.filter((x) => x.deck === deck)) {
      const steps =
        g.firstStep === g.lastStep ? `step ${g.firstStep}` : `steps ${g.firstStep}-${g.lastStep}`;
      lines.push(
        `- slide ${g.slide}, ${steps}: ${KIND_TEXT[g.kind]} by ${Math.round(g.px)} px: ${g.element}`,
      );
    }
  }
  if (errors.length > 0) {
    lines.push('', '## Could not be scanned');
    for (const e of errors) lines.push(`- ${e.deck}: ${e.reason}`);
  }
  return lines.join('\n') + '\n';
}

// What scanning one deck gave.
export interface DeckResult {
  deck: string;
  slides: number;
  findings: Finding[];
  error?: ScanError;
}

// The results of all the decks as one: the groups, the totals, the decks that failed, and whether
// everything is fine.
export function summarize(results: DeckResult[]) {
  const groups = groupFindings(results.flatMap((r) => r.findings));
  const errors = results.flatMap((r) => (r.error ? [r.error] : []));
  return {
    groups,
    errors,
    totals: { decks: results.length, slides: results.reduce((sum, r) => sum + r.slides, 0) },
    ok: groups.length === 0 && errors.length === 0,
  };
}
