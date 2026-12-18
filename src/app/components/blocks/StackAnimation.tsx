import { motion } from 'motion/react';
import type { StackStep } from '../../../types/slide';
import { stateAt } from '../../animations/animationState';
import { fadeInAndMove } from '../../animations/motionConfig';
import { stackScale } from '../../animations/stackScale';

// The call stack animation: frames piled with the newest on top. A step lists the frames from the
// oldest to the newest, so they are drawn in reverse. Each frame shows the function's name, then
// its variables as `name = value` lines. `step` is how many steps are done (undefined: the slide
// is shown whole, so the last state shows).
export function StackAnimation({ steps, step }: { steps: StackStep[]; step?: number }) {
  const state = stateAt(steps, step);
  if (!state) return null;
  const newestFirst = state.frames.map((frame, index) => ({ frame, index })).reverse();
  // A stack too tall for the room above the footer is scaled down as a whole.
  const scale = stackScale(state.frames);
  return (
    <div className="stack" style={scale < 1 ? { transform: `scale(${scale})` } : undefined}>
      {newestFirst.map(({ frame, index }, position) => (
        <motion.div
          className={position === 0 ? 'stack-frame stack-frame-top' : 'stack-frame'}
          key={index}
          {...fadeInAndMove}
        >
          <div className="stack-frame-name">{frame.name}</div>
          {frame.variables.map((variable) => (
            <div className="stack-line" key={variable.name}>
              {variable.name} = {variable.value.source}
            </div>
          ))}
        </motion.div>
      ))}
    </div>
  );
}
