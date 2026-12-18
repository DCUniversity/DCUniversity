import type { VariablesStep } from '../../../types/slide';
import { stateAt } from '../../animations/animationState';
import { VariableBox } from './VariableBox';

// The variables animation: a row of variable boxes. `step` is how many steps are done (undefined:
// the slide is shown whole, so the last state shows).
export function VariablesAnimation({ steps, step }: { steps: VariablesStep[]; step?: number }) {
  const state = stateAt(steps, step);
  return (
    <div className="variables">
      {state?.variables.map((variable) => (
        <VariableBox key={variable.name} name={variable.name} value={variable.value} />
      ))}
    </div>
  );
}
