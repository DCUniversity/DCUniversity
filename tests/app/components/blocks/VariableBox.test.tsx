import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { VariableBox } from '../../../../src/app/components/blocks/VariableBox';
import { value } from '../../../helpers/pyValues';

describe('VariableBox', () => {
  it('shows the value on the box and the name below it', () => {
    const { container } = render(<VariableBox name="idade" value={value('int', '18')} />);

    expect(container.querySelector('.variable-box .variable-box-value')?.textContent).toBe('18');
    expect(container.querySelector('.variable-name')?.textContent).toBe('idade');
  });

  it('draws the value as written, quotes and all', () => {
    const { container } = render(<VariableBox name="a" value={value('str', "'oi'", 'oi')} />);

    expect(container.querySelector('.variable-box-value')?.textContent).toBe("'oi'");
  });

  it('draws a list, a dictionary and a set as the text written in the deck', () => {
    const list = render(<VariableBox name="a" value={value('list', '[1, 2]')} />);
    expect(list.container.querySelector('.variable-box-value')?.textContent).toBe('[1, 2]');

    const dict = render(<VariableBox name="b" value={value('dict', "{'a': 1}")} />);
    expect(dict.container.querySelector('.variable-box-value')?.textContent).toBe("{'a': 1}");

    const set = render(<VariableBox name="c" value={value('set', '{1, 2}')} />);
    expect(set.container.querySelector('.variable-box-value')?.textContent).toBe('{1, 2}');
  });

  it('has the tape that comes down from the top of the box', () => {
    const { container } = render(<VariableBox name="a" value={value('int', '1')} />);

    expect(container.querySelector('.variable-box > .variable-box-tape')).not.toBeNull();
  });

  it('shrinks a long value so it fits the box', () => {
    const short = render(<VariableBox name="a" value={value('int', '7')} />);
    expect(
      (short.container.querySelector('.variable-box-value') as HTMLElement).style.fontSize,
    ).toBe('36px');

    const long = render(
      <VariableBox name="a" value={value('str', "'uma frase bem comprida demais'")} />,
    );
    expect(
      (long.container.querySelector('.variable-box-value') as HTMLElement).style.fontSize,
    ).toBe('18px');
  });
});
