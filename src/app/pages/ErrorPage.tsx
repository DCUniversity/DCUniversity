import type { DeckProblem } from '../../types/content';

// The screen shown instead of a deck that has an error (while writing decks). The text is in
// English on purpose: it is for the author, like the error messages themselves.
export function ErrorPage({ problem, homeHref = './' }: { problem: DeckProblem; homeHref?: string }) {
  return (
    <main className="error-page">
      <h1>This deck has an error</h1>
      <dl>
        <dt>File</dt>
        <dd>{problem.file}</dd>
        {problem.line !== undefined && (
          <>
            <dt>Line</dt>
            <dd>{problem.line}</dd>
          </>
        )}
        {problem.column !== undefined && (
          <>
            <dt>Column</dt>
            <dd>{problem.column}</dd>
          </>
        )}
        <dt>Reason</dt>
        <dd>{problem.reason}</dd>
      </dl>
      <a href={homeHref}>Back to the homepage</a>
    </main>
  );
}
