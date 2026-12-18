import type { ListStep, PyValue } from '../../../types/slide';
import { stateAt } from '../../animations/animationState';
import { cellKey, markedCells } from '../../animations/markedCells';

// A row of cells, each with its index below. A list or tuple in a cell is a row of smaller cells
// inside it (docs/specs/design/slides.md, List diagram); any other value is its text as written.
function Row({
  items,
  path,
  marked,
}: {
  items: PyValue[];
  path: number[];
  marked: Set<string>;
}) {
  const nested = path.length > 0;
  return (
    <div className={nested ? 'list-row list-row-nested' : 'list-row'}>
      {items.map((item, index) => {
        const here = [...path, index];
        const inside = (item.kind === 'list' || item.kind === 'tuple') && item.items.length > 0;
        const classes = ['list-cell'];
        if (nested) classes.push('list-cell-nested');
        if (marked.has(cellKey(here))) classes.push('list-cell-marked');
        return (
          <div className="list-slot" key={index}>
            <div className={classes.join(' ')}>
              {inside ? (
                <Row items={item.items} path={here} marked={marked} />
              ) : (
                <span className="list-value">{item.source}</span>
              )}
            </div>
            <div className="list-index">{index}</div>
          </div>
        );
      })}
    </div>
  );
}

// The list diagram animation: the list's name, then its cells. `step` is how many steps are done
// (undefined: the slide is shown whole, so the last state shows).
export function ListDiagram({ steps, step }: { steps: ListStep[]; step?: number }) {
  const state = stateAt(steps, step);
  if (!state) return null;
  return (
    <div className="list-diagram">
      <div className="list-diagram-name">{state.name}</div>
      <Row items={state.items} path={[]} marked={markedCells(state.items, state.marks)} />
    </div>
  );
}
