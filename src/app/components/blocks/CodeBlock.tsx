import type { CodeLine, CodeStep, StepMode } from '../../../types/slide';
import { Tokens } from './Tokens';

// A code block: a line number column, then the colored lines. With steps, `step` of them are done:
// highlight keeps every line visible and lights the line of the current step; reveal also hides the
// lines after it. Step 0 lights nothing (and reveal shows nothing). The variable boxes of a step
// are drawn in step 5.
export function CodeBlock({
  lines,
  steps,
  step,
}: {
  lines: CodeLine[];
  steps?: { mode: StepMode; steps: CodeStep[] };
  step?: number; // without it, the block is shown whole
}) {
  const stepping = steps !== undefined && step !== undefined;
  const current: CodeStep | undefined = stepping
    ? steps.steps[Math.min(step, steps.steps.length) - 1]
    : undefined;
  return (
    <div className="slide-code">
      {lines.map((line, index) => {
        const classes = ['slide-code-line'];
        if (current && current.line === index + 1) classes.push('slide-code-line-lit');
        if (stepping && steps.mode === 'reveal' && (!current || index + 1 > current.line)) {
          classes.push('slide-step-hidden');
        }
        return (
          <div className={classes.join(' ')} key={index}>
            <span className="slide-code-number">{index + 1}</span>
            <span className="slide-code-text">
              <Tokens line={line} />
            </span>
          </div>
        );
      })}
    </div>
  );
}
