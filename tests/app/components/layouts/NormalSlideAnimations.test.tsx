import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NormalSlide } from '../../../../src/app/components/layouts/NormalSlide';
import { run } from '../../../helpers/runs';
import { value } from '../../../helpers/pyValues';

const variables = {
  kind: 'variables' as const,
  steps: [
    { variables: [{ name: 'a', value: value('int', '1') }] },
    { variables: [{ name: 'a', value: value('int', '2') }] },
  ],
};
const list = {
  kind: 'list' as const,
  ordered: false,
  items: [{ runs: [run('Um')], children: [] }],
};

const shownValues = (container: HTMLElement) =>
  [...container.querySelectorAll('.variable-box-value')].map((element) => element.textContent);

describe('NormalSlide animations', () => {
  it('draws a variables block in the body', () => {
    const { container } = render(<NormalSlide title="T" body={[variables]} footer="R" />);

    expect(container.querySelector('.slide-body > .variables')).not.toBeNull();
  });

  it('shows the last state of the animation when the slide is shown whole', () => {
    const { container } = render(<NormalSlide title="T" body={[variables]} footer="R" />);

    expect(shownValues(container)).toEqual(['2']);
  });

  it('shows nothing of the animation at step 0 and then one state per step', () => {
    const at = (step: number) =>
      shownValues(
        render(<NormalSlide title="T" body={[variables]} step={step} footer="R" />).container,
      );

    expect(at(0)).toEqual([]);
    expect(at(1)).toEqual(['1']);
    expect(at(2)).toEqual(['2']);
  });

  it('runs after a list: the list finishes before the animation starts', () => {
    const at = (step: number) =>
      render(<NormalSlide title="T" body={[list, variables]} step={step} footer="R" />).container;

    expect(shownValues(at(1))).toEqual([]);
    expect(shownValues(at(2))).toEqual(['1']);
    expect(shownValues(at(3))).toEqual(['2']);
  });
});
