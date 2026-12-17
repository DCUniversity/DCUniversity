import type { CodeLine } from '../../../types/slide';
import { Tokens } from './Tokens';

// One to three lines of code in large type, centered, with no line numbers.
export function LargeCode({ lines }: { lines: CodeLine[] }) {
  return (
    <div className="slide-large">
      {lines.map((line, index) => (
        <div className="slide-large-line" key={index}>
          <Tokens line={line} />
        </div>
      ))}
    </div>
  );
}
