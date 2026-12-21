import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TopBar } from '../../../../src/app/components/home/TopBar';

const subjects = [
  { folder: 'python', title: 'Python' },
  { folder: 'math', title: 'Matemática' },
];

function setup(overrides: Partial<Parameters<typeof TopBar>[0]> = {}) {
  const onSelectSubject = vi.fn();
  const onToggleTheme = vi.fn();
  const view = render(
    <TopBar
      shortName="DCU"
      subjects={subjects}
      current="python"
      theme="light"
      onSelectSubject={onSelectSubject}
      onToggleTheme={onToggleTheme}
      {...overrides}
    />,
  );
  return { ...view, onSelectSubject, onToggleTheme };
}

describe('TopBar', () => {
  it('shows the short name at the left, before the tabs', () => {
    const { container } = setup();

    const bar = container.querySelector('.home-topbar')!;
    expect(bar.firstElementChild?.className).toBe('home-name');
    expect(bar.querySelector('.home-name')?.textContent).toBe('DCU');
  });

  it('has one tab per subject, in order', () => {
    const { container } = setup();

    const tabs = [...container.querySelectorAll('.home-tab')].map((tab) => tab.textContent);
    expect(tabs).toEqual(['Python', 'Matemática']);
  });

  it('marks the current subject only', () => {
    const { container } = setup({ current: 'math' });

    const marked = [...container.querySelectorAll('.home-tab')].map((tab) => [
      tab.classList.contains('home-tab-current'),
      tab.getAttribute('aria-current'),
    ]);
    expect(marked).toEqual([
      [false, null],
      [true, 'true'],
    ]);
  });

  it('tells which subject was chosen when a tab is clicked', () => {
    const { onSelectSubject } = setup();

    fireEvent.click(screen.getByRole('button', { name: 'Matemática' }));

    expect(onSelectSubject).toHaveBeenCalledWith('math');
  });

  it('shows the settings slot just before the theme button, at the right', () => {
    const { container } = setup({ settings: <div className="settings">menu</div> });

    const children = [...container.querySelector('.home-topbar')!.children];
    expect(children.map((child) => child.className)).toEqual([
      'home-name',
      'home-tabs',
      'settings',
      'home-theme-button',
    ]);
  });

  it('has the theme button at the right, showing where a click goes', () => {
    const light = setup({ theme: 'light' });
    expect(light.container.querySelector('.home-topbar > .home-theme-button .lucide-moon')).not.toBeNull();
    light.unmount();

    const dark = setup({ theme: 'dark' });
    expect(dark.container.querySelector('.lucide-sun')).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Mudar para o tema claro' })).toBeTruthy();
  });

  it('switches the theme when the theme button is clicked', () => {
    const { onToggleTheme } = setup();

    fireEvent.click(screen.getByRole('button', { name: 'Mudar para o tema escuro' }));

    expect(onToggleTheme).toHaveBeenCalledTimes(1);
  });
});
