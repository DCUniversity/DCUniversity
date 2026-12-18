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

describe('NormalSlide list diagram', () => {
  const diagram = {
    kind: 'listDiagram' as const,
    steps: [
      { name: 'a', items: [value('int', '1')], marks: [] },
      { name: 'a', items: [value('int', '1'), value('int', '2')], marks: [] },
    ],
  };
  const cells = (container: HTMLElement) => container.querySelectorAll('.list-diagram .list-cell');

  it('draws a list diagram in the body, one state per step', () => {
    const at = (step: number) =>
      render(<NormalSlide title="T" body={[diagram]} step={step} footer="R" />).container;

    expect(at(0).querySelector('.slide-body > .list-diagram')).toBeNull();
    expect(cells(at(1))).toHaveLength(1);
    expect(cells(at(2))).toHaveLength(2);
  });

  it('shows the last state when the slide is shown whole', () => {
    const { container } = render(<NormalSlide title="T" body={[diagram]} footer="R" />);

    expect(cells(container)).toHaveLength(2);
  });
});

describe('NormalSlide dictionary', () => {
  const dict = {
    kind: 'dict' as const,
    steps: [
      { name: 'd', entries: [{ key: value('str', "'a'", 'a'), value: value('int', '1') }], marks: [] },
      {
        name: 'd',
        entries: [
          { key: value('str', "'a'", 'a'), value: value('int', '1') },
          { key: value('str', "'b'", 'b'), value: value('int', '2') },
        ],
        marks: [],
      },
    ],
  };
  const rows = (container: HTMLElement) => container.querySelectorAll('.dict-diagram .dict-row');

  it('draws a dictionary in the body, one state per step', () => {
    const at = (step: number) =>
      render(<NormalSlide title="T" body={[dict]} step={step} footer="R" />).container;

    expect(at(0).querySelector('.slide-body > .dict-diagram')).toBeNull();
    expect(rows(at(1))).toHaveLength(1);
    expect(rows(at(2))).toHaveLength(2);
  });

  it('shows the last state when the slide is shown whole', () => {
    const { container } = render(<NormalSlide title="T" body={[dict]} footer="R" />);

    expect(rows(container)).toHaveLength(2);
  });
});

describe('NormalSlide call stack', () => {
  const stack = {
    kind: 'stack' as const,
    steps: [
      { frames: [{ name: 'main', variables: [] }] },
      {
        frames: [
          { name: 'main', variables: [] },
          { name: 'f', variables: [] },
        ],
      },
    ],
  };
  const frames = (container: HTMLElement) => container.querySelectorAll('.stack .stack-frame');

  it('draws a call stack in the body, one state per step', () => {
    const at = (step: number) =>
      render(<NormalSlide title="T" body={[stack]} step={step} footer="R" />).container;

    expect(at(0).querySelector('.slide-body > .stack')).toBeNull();
    expect(frames(at(1))).toHaveLength(1);
    expect(frames(at(2))).toHaveLength(2);
  });

  it('shows the last state when the slide is shown whole', () => {
    const { container } = render(<NormalSlide title="T" body={[stack]} footer="R" />);

    expect(frames(container)).toHaveLength(2);
  });
});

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
