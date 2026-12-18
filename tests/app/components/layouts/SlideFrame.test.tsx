import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SlideFrame } from '../../../../src/app/components/layouts/SlideFrame';

describe('SlideFrame', () => {
  // The scaling itself is CSS (see design/slides.md); jsdom does no layout,
  // so it is checked in the browser tests of step 7.
  it('puts its content inside the stage that the CSS scales', () => {
    const { container } = render(
      <SlideFrame>
        <p>conteúdo</p>
      </SlideFrame>,
    );

    const stage = container.querySelector('.slide-frame > .slide-stage');
    expect(stage?.textContent).toBe('conteúdo');
  });

  // Shown only on a narrow, portrait screen (CSS; checked in the browser tests of step 7).
  it('has a hint to turn the phone, next to the stage and not scaled with it', () => {
    const { container } = render(<SlideFrame>x</SlideFrame>);

    const hint = container.querySelector('.slide-frame > .rotate-hint');
    expect(hint?.textContent).toBe('Gire o celular para ler melhor os slides');
    expect(container.querySelector('.slide-stage .rotate-hint')).toBeNull();
  });

  it('tells onClick and onMouseDown when the frame is clicked or pressed', () => {
    const onClick = vi.fn();
    const onMouseDown = vi.fn();
    const { container } = render(
      <SlideFrame onClick={onClick} onMouseDown={onMouseDown}>
        <p>x</p>
      </SlideFrame>,
    );
    const frame = container.querySelector('.slide-frame')!;

    fireEvent.mouseDown(frame);
    fireEvent.click(frame);

    expect(onMouseDown).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('works with no handlers', () => {
    const { container } = render(<SlideFrame>x</SlideFrame>);
    const frame = container.querySelector('.slide-frame')!;

    expect(() => {
      fireEvent.mouseDown(frame);
      fireEvent.click(frame);
    }).not.toThrow();
  });
});
