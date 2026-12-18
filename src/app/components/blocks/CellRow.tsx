import { motion } from 'motion/react';
import type { PyValue } from '../../../types/slide';
import { cellKey } from '../../animations/markedCells';
import { fadeInAndMove } from '../../animations/motionConfig';

// A row of cells, each with its index below. A list or tuple in a cell is a row of smaller cells
// inside it (docs/specs/design/slides.md, List diagram); any other value is its text as written.
// `path` is where the row is (empty for the top row, the positions that lead to it otherwise) and
// `marked` holds the keys of the cells to mark.
export function CellRow({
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
          <motion.div className="list-slot" key={index} {...fadeInAndMove}>
            <div className={classes.join(' ')}>
              {inside ? (
                <CellRow items={item.items} path={here} marked={marked} />
              ) : (
                <span className="list-value">{item.source}</span>
              )}
            </div>
            <div className="list-index">{index}</div>
          </motion.div>
        );
      })}
    </div>
  );
}
