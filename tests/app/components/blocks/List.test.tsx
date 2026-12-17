import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { List } from '../../../../src/app/components/blocks/List';
import type { ListItem, Run } from '../../../../src/types/slide';
import { run } from '../../../helpers/runs';

const item = (text: string, children: ListItem[] = []): ListItem => ({
  runs: [run(text)],
  children,
});

describe('List', () => {
  it('draws an unordered list, one li per item, in order', () => {
    const { container } = render(<List ordered={false} items={[item('Um'), item('Dois')]} />);

    const items = [...container.querySelectorAll('ul.slide-list > li')];
    expect(items.map((element) => element.textContent)).toEqual(['Um', 'Dois']);
  });

  it('draws an ordered list with an ol element', () => {
    const { container } = render(<List ordered={true} items={[item('Um'), item('Dois')]} />);

    expect(container.querySelectorAll('ol.slide-list > li')).toHaveLength(2);
    expect(container.querySelector('ul')).toBeNull();
  });

  it('draws sub-items in a list inside their parent item', () => {
    const { container } = render(
      <List ordered={false} items={[item('Pai', [item('Filho um'), item('Filho dois')])]} />,
    );

    const children = [...container.querySelectorAll('li > ul > li')];
    expect(children.map((element) => element.textContent)).toEqual(['Filho um', 'Filho dois']);
  });

  it('draws the sub-items of an ordered list as an ordered list too', () => {
    const { container } = render(
      <List ordered={true} items={[item('Pai', [item('Filho um'), item('Filho dois')])]} />,
    );

    const children = [...container.querySelectorAll('ol.slide-list > li > ol.slide-list > li')];
    expect(children.map((element) => element.textContent)).toEqual(['Filho um', 'Filho dois']);
    expect(container.querySelector('ul')).toBeNull();
  });

  it('draws formatted text inside an item', () => {
    const bold: Run = { text: 'forte', bold: true, italic: false, code: false };
    const { container } = render(
      <List ordered={false} items={[{ runs: [bold], children: [] }]} />,
    );

    expect(container.querySelector('li strong')?.textContent).toBe('forte');
  });
});
