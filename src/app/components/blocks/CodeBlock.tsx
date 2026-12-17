import type { CodeLine } from '../../../types/slide';
import { Tokens } from './Tokens';

// A code block: a line number column, then the colored lines. (Its steps are drawn from step 4.)
export function CodeBlock({ lines }: { lines: CodeLine[] }) {
  return (
    <div className="slide-code">
      {lines.map((line, index) => (
        <div className="slide-code-line" key={index}>
          <span className="slide-code-number">{index + 1}</span>
          <span className="slide-code-text">
            <Tokens line={line} />
          </span>
        </div>
      ))}
    </div>
  );
}
