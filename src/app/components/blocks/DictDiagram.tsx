import { motion } from 'motion/react';
import type { DictStep } from '../../../types/slide';
import { stateAt } from '../../animations/animationState';
import { markedRows } from '../../animations/markedCells';
import { fadeInAndMove } from '../../animations/motionConfig';
import { CellRow } from './CellRow';

// The dictionary animation: the name, then a table with one row per key (key cell, value cell). A
// list or tuple that is a value is drawn as nested cells; any other value, and every key, as the
// text written in the deck. `step` is how many steps are done (undefined: the last state shows).
// Each cell fades in when it appears and moves when rows come or go.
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
          const list =
            (entry.value.kind === 'list' || entry.value.kind === 'tuple') &&
            entry.value.items.length > 0
              ? entry.value.items
              : undefined;
          return (
            <div className="dict-row" key={row}>
              <motion.div className={keyClass} {...fadeInAndMove}>
                <span className="dict-text">{entry.key.source}</span>
              </motion.div>
              <motion.div className={valueClass} {...fadeInAndMove}>
                {list ? (
                  <CellRow items={list} path={[row]} marked={marked.cells} />
                ) : (
                  <span className="dict-text">{entry.value.source}</span>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
