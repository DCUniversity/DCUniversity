import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { formatReport, summarize, type DeckResult } from './report.ts';

// `npm run test:overflow` (docs/specs/code/overflow-check.md): runs the scan on the real content,
// then merges what each deck wrote into test-results/overflow/report.md and report.json.
// Exits with 1 when something overflows or a deck could not be scanned.
const out = 'test-results/overflow';
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const run = spawnSync('npx', ['playwright', 'test', '-c', 'playwright.overflow.config.ts'], {
  stdio: 'inherit',
  shell: true,
});

const results: DeckResult[] = existsSync(`${out}/decks`)
  ? readdirSync(`${out}/decks`, { withFileTypes: true })
      .filter((file) => file.isFile())
      .map((file) => JSON.parse(readFileSync(`${out}/decks/${file.name}`, 'utf8')))
  : [];
const summary = summarize(results);
writeFileSync(`${out}/report.md`, formatReport(summary.groups, summary.totals, summary.errors));
writeFileSync(`${out}/report.json`, JSON.stringify(summary, null, 2));
console.log(`\nOverflow report: ${out}/report.md`);
process.exit(summary.ok && run.status === 0 ? 0 : 1);
