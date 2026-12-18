import type { DictStep } from '../../../types/slide';
import { stateAt } from '../../animations/animationState';
import { markedRows } from '../../animations/markedCells';
import { CellRow } from './CellRow';

// The dictionary animation: the name, then a table with one row per key (key cell, value cell). A
// list or tuple that is a value is drawn as nested cells; any other value, and every key, as the
// text written in the deck. `step` is how many steps are done (undefined: the last state shows).
export function DictDiagram({ steps, step }: { steps: DictStep[]; step?: number }) {
  const state = stateAt(steps, step);
  if (!state) return null;
  const marked = markedRows(state.entries, state.marks);
  return (
    <div className="dict-diagram">
      <div className="dict-diagram-name">{state.name}</div>
      <div className="dict-rows">
        {state.entries.map((entry, row) => {
          const whole = marked.rows.has(row);
          const keyClass = whole ? 'dict-cell dict-key dict-cell-marked' : 'dict-cell dict-key';
          const valueClass =
            whole || marked.values.has(row)
              ? 'dict-cell dict-value dict-cell-marked'
              : 'dict-cell dict-value';
          const inside =
            (entry.value.kind === 'list' || entry.value.kind === 'tuple') &&
            entry.value.items.length > 0;
          return (
            <div className="dict-row" key={row}>
              <div className={keyClass}>
                <span className="dict-text">{entry.key.source}</span>
              </div>
              <div className={valueClass}>
                {inside && (entry.value.kind === 'list' || entry.value.kind === 'tuple') ? (
                  <CellRow items={entry.value.items} path={[row]} marked={marked.cells} />
                ) : (
                  <span className="dict-text">{entry.value.source}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
