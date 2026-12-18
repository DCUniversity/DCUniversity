import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ControlBar } from '../../../src/app/components/ControlBar';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

function bar(overrides: Partial<Parameters<typeof ControlBar>[0]> = {}) {
  const handlers = {
    onToggleTheme: vi.fn(),
    onHome: vi.fn(),
    onBack: vi.fn(),
    onForward: vi.fn(),
  };
  const view = render(<ControlBar theme="light" {...handlers} {...overrides} />);
  return { ...view, ...handlers };
}

describe('ControlBar', () => {
  it('has four buttons in order: theme, home, back, forward', () => {
    bar();

    const names = screen.getAllByRole('button').map((button) => button.getAttribute('aria-label'));
    expect(names).toEqual([
      'Mudar para o tema escuro',
      'Voltar ao início',
      'Slide anterior',
      'Próximo slide',
    ]);
  });

  it('shows the moon in the light theme and the sun in the dark theme (where the click goes)', () => {
    const light = bar({ theme: 'light' });
    expect(light.container.querySelector('.lucide-moon')).not.toBeNull();
    expect(light.container.querySelector('.lucide-sun')).toBeNull();
    light.unmount();

    const dark = bar({ theme: 'dark' });
    expect(dark.container.querySelector('.lucide-sun')).not.toBeNull();
    expect(dark.container.querySelector('.lucide-moon')).toBeNull();
    expect(screen.getByRole('button', { name: 'Mudar para o tema claro' })).toBeTruthy();
  });

  it('draws the home, back and forward icons', () => {
    const { container } = bar();

    expect(container.querySelector('.lucide-house')).not.toBeNull();
    expect(container.querySelector('.lucide-arrow-left')).not.toBeNull();
    expect(container.querySelector('.lucide-arrow-right')).not.toBeNull();
  });

  it('calls the matching handler for each button', () => {
    const { onToggleTheme, onHome, onBack, onForward } = bar();

    fireEvent.click(screen.getByRole('button', { name: 'Mudar para o tema escuro' }));
    fireEvent.click(screen.getByRole('button', { name: 'Voltar ao início' }));
    fireEvent.click(screen.getByRole('button', { name: 'Slide anterior' }));
    fireEvent.click(screen.getByRole('button', { name: 'Próximo slide' }));

    expect(onToggleTheme).toHaveBeenCalledTimes(1);
    expect(onHome).toHaveBeenCalledTimes(1);
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(onForward).toHaveBeenCalledTimes(1);
  });

  it('does not let a click or a mouse press reach the slide behind it', () => {
    const behindClick = vi.fn();
    const behindDown = vi.fn();
    render(
      <div onClick={behindClick} onMouseDown={behindDown}>
        <ControlBar
          theme="light"
          onToggleTheme={() => {}}
          onHome={() => {}}
          onBack={() => {}}
          onForward={() => {}}
        />
      </div>,
    );
    const button = screen.getByRole('button', { name: 'Próximo slide' });

    fireEvent.mouseDown(button);
    fireEvent.click(button);

    expect(behindClick).not.toHaveBeenCalled();
    expect(behindDown).not.toHaveBeenCalled();
  });

  it('fades when the mouse is idle and comes back when it moves', () => {
    const { container } = bar();
    const element = container.querySelector('.control-bar')!;
    expect(element.classList.contains('control-bar-idle')).toBe(false);

    act(() => void vi.advanceTimersByTime(2500));
    expect(element.classList.contains('control-bar-idle')).toBe(true);

    act(() => void window.dispatchEvent(new MouseEvent('mousemove')));
    expect(element.classList.contains('control-bar-idle')).toBe(false);
  });
});
