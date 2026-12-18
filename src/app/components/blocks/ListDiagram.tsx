import type { ListStep } from '../../../types/slide';
import { stateAt } from '../../animations/animationState';
import { markedCells } from '../../animations/markedCells';
import { CellRow } from './CellRow';

// The list diagram animation: the list's name, then its cells. `step` is how many steps are done
// (undefined: the slide is shown whole, so the last state shows).
export function ListDiagram({ steps, step }: { steps: ListStep[]; step?: number }) {
  const state = stateAt(steps, step);
  if (!state) return null;
  return (
    <div className="list-diagram">
      <div className="list-diagram-name">{state.name}</div>
      <CellRow items={state.items} path={[]} marked={markedCells(state.items, state.marks)} />
    </div>
  );
}
