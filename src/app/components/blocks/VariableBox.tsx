import { motion } from 'motion/react';
import { boxValueSize } from '../../animations/animationState';
import { fadeInAndMove } from '../../animations/motionConfig';
import type { PyValue } from '../../../types/slide';

// A variable: a cardboard box holding its value (as written in the deck), with the name below it.
// It fades in when it appears and moves when its neighbours come or go.
export function VariableBox({ name, value }: { name: string; value: PyValue }) {
  return (
    <motion.div className="variable-group" {...fadeInAndMove}>
      <div className="variable-box">
        <div className="variable-box-tape" />
        <span className="variable-box-value" style={{ fontSize: `${boxValueSize(value.source)}px` }}>
          {value.source}
        </span>
      </div>
      <div className="variable-name">{name}</div>
    </motion.div>
  );
}
