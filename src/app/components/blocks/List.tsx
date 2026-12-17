import type { ListItem } from '../../../types/slide';
import { Runs } from './Runs';

// A list with up to two levels. Sub-items are drawn with the same kind of list as their parent.
export function List({ ordered, items }: { ordered: boolean; items: ListItem[] }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag className="slide-list">
      {items.map((item, index) => (
        <li key={index}>
          <Runs runs={item.runs} />
          {item.children.length > 0 && <List ordered={ordered} items={item.children} />}
        </li>
      ))}
    </Tag>
  );
}
