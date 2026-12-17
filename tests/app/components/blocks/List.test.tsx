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

  describe('revealing step by step', () => {
    const hiddenTexts = (container: HTMLElement) =>
      [...container.querySelectorAll('li.slide-step-hidden')].map((element) => element.firstChild?.textContent);

    it('hides nothing when no step count is given', () => {
      const { container } = render(<List ordered={false} items={[item('Um'), item('Dois')]} />);

      expect(container.querySelector('.slide-step-hidden')).toBeNull();
    });

    it('hides every item before the first step', () => {
      const { container } = render(
        <List ordered={false} items={[item('Um'), item('Dois')]} shown={0} />,
      );

      expect(hiddenTexts(container)).toEqual(['Um', 'Dois']);
    });

    it('shows one more item with each step, keeping the place of the hidden ones', () => {
      const { container } = render(
        <List ordered={false} items={[item('Um'), item('Dois'), item('Três')]} shown={1} />,
      );

      expect(hiddenTexts(container)).toEqual(['Dois', 'Três']);
      expect(container.querySelectorAll('li')).toHaveLength(3);
    });

    it('shows everything once all steps are done', () => {
      const { container } = render(
        <List ordered={false} items={[item('Um'), item('Dois')]} shown={2} />,
      );

      expect(container.querySelector('.slide-step-hidden')).toBeNull();
    });

    it('gives each sub-item its own step, right after its parent', () => {
      const items = [item('Pai', [item('A'), item('B')]), item('Outro')];

      const { container } = render(<List ordered={false} items={items} shown={2} />);

      expect(hiddenTexts(container)).toEqual(['B', 'Outro']);
    });

    it('hides the sub-items together with a hidden parent', () => {
      const items = [item('Pai', [item('A')])];

      const { container } = render(<List ordered={true} items={items} shown={0} />);

      expect(container.querySelectorAll('li.slide-step-hidden')).toHaveLength(2);
    });
  });

  it('draws formatted text inside an item', () => {
    const bold: Run = { text: 'forte', bold: true, italic: false, code: false };
    const { container } = render(
      <List ordered={false} items={[{ runs: [bold], children: [] }]} />,
    );

    expect(container.querySelector('li strong')?.textContent).toBe('forte');
  });
});
