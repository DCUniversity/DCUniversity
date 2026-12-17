import type { Run } from '../../../types/slide';
import { Runs } from './Runs';

// Big centered text. Inline code in it is drawn in the highlight color.
export function BigText({ paragraphs }: { paragraphs: Run[][] }) {
  return (
    <div className="slide-bigtext">
      {paragraphs.map((runs, index) => (
        <p key={index}>
          <Runs runs={runs} />
        </p>
      ))}
    </div>
  );
}
