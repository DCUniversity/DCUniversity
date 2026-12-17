import type { CalloutType, Run } from '../../../types/slide';
import { Runs } from './Runs';

const LABELS: Record<CalloutType, string> = {
  tip: 'Dica',
  warning: 'Atenção',
  mistake: 'Erro comum',
  note: 'Nota',
};

// A callout: a label for its type, then its paragraphs.
export function Callout({ type, paragraphs }: { type: CalloutType; paragraphs: Run[][] }) {
  return (
    <div className={`slide-callout slide-callout-${type}`}>
      <p className="slide-callout-label">{LABELS[type]}</p>
      {paragraphs.map((runs, index) => (
        <p className="slide-callout-text" key={index}>
          <Runs runs={runs} />
        </p>
      ))}
    </div>
  );
}
