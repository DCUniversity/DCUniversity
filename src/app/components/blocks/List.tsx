import type { ListItem } from '../../../types/slide';
import { listSteps } from '../../navigation/position';
import { Runs } from './Runs';

// A list with up to two levels. Sub-items are drawn with the same kind of list as their parent.
// `shown` is how many items are revealed (every item and sub-item is one step, a sub-item right
// after its parent); the others keep their place but are hidden. Without it, everything is shown.
export function List({
  ordered,
  items,
  shown,
  first = 0,
}: {
  ordered: boolean;
  items: ListItem[];
  shown?: number;
  first?: number; // the step number of the first item (used for the sub-list of an item)
}) {
  const Tag = ordered ? 'ol' : 'ul';
  let step = first;
  return (
    <Tag className="slide-list">
      {items.map((item, index) => {
        const own = step;
        step += 1 + listSteps(item.children);
        const hidden = shown !== undefined && own >= shown;
        return (
          <li key={index} className={hidden ? 'slide-step-hidden' : undefined}>
            <Runs runs={item.runs} />
            {item.children.length > 0 && (
              <List ordered={ordered} items={item.children} shown={shown} first={own + 1} />
            )}
          </li>
        );
      })}
    </Tag>
  );
}
