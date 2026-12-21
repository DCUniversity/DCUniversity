import { useLayoutEffect, useRef, useState } from 'react';
import type { CodeLine, CodeStep, StepMode } from '../../../types/slide';
import { boxScale } from '../../animations/boxScale';
import { Tokens } from './Tokens';
import { VariableBox } from './VariableBox';

// A code block: a line number column, then the colored lines. With steps, `step` of them are done:
// highlight keeps every line visible and lights the line of the current step; reveal also hides the
// lines after it. Step 0 lights nothing (and reveal shows nothing). When some step has variables,
// the variable boxes of the current step sit to the right of the code (docs/specs/design/slides.md),
// and the code stays in place at the steps with none.
export function CodeBlock({
  lines,
  steps,
  step,
}: {
  lines: CodeLine[];
  steps?: { mode: StepMode; steps: CodeStep[] };
  step?: number; // without it, the block is shown whole
}) {
  // The room beside the code for the variable boxes, measured once the row is drawn. The boxes are
  // scaled down to fit it (docs/specs/design/slides.md, Variable boxes).
  const room = useRef<HTMLDivElement>(null);
  const [roomWidth, setRoomWidth] = useState(0);
  useLayoutEffect(() => {
    setRoomWidth(room.current?.clientWidth ?? 0);
  }, [lines]);

  const stepping = steps !== undefined && step !== undefined;
  const current: CodeStep | undefined = stepping
    ? steps.steps[Math.min(step, steps.steps.length) - 1]
    : undefined;
  const code = (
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

  if (!steps?.steps.some((codeStep) => codeStep.variables.length > 0)) return code;
  const mostBoxes = Math.max(...steps.steps.map((codeStep) => codeStep.variables.length));
  const scale = boxScale(mostBoxes, roomWidth);
  return (
    <div className="slide-code-row">
      {code}
      <div className="slide-code-variables" ref={room}>
        <div
          className="slide-code-boxes"
          style={scale < 1 ? { transform: `scale(${scale})` } : undefined}
        >
          {current?.variables.map((variable) => (
            <VariableBox key={variable.name} name={variable.name} value={variable.value} />
          ))}
        </div>
      </div>
    </div>
  );
}
