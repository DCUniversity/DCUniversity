import { Fragment, type ReactNode } from 'react';
import type { Run } from '../../../types/slide';

// Text with its formatting: bold, italic and inline code can be combined.
export function Runs({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((run, index) => {
        let node: ReactNode = run.text;
        if (run.code) node = <code>{node}</code>;
        if (run.italic) node = <em>{node}</em>;
        if (run.bold) node = <strong>{node}</strong>;
        return <Fragment key={index}>{node}</Fragment>;
      })}
    </>
  );
}
