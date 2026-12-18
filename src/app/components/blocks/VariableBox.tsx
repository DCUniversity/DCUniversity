import { boxValueSize } from '../../animations/animationState';
import type { PyValue } from '../../../types/slide';

// A variable: a cardboard box holding its value (as written in the deck), with the name below it.
export function VariableBox({ name, value }: { name: string; value: PyValue }) {
  return (
    <div className="variable-group">
      <div className="variable-box">
        <div className="variable-box-tape" />
        <span className="variable-box-value" style={{ fontSize: `${boxValueSize(value.source)}px` }}>
          {value.source}
        </span>
      </div>
      <div className="variable-name">{name}</div>
    </div>
  );
}
