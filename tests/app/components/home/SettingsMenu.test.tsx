import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SettingsMenu } from '../../../../src/app/components/home/SettingsMenu';
import { NAME_KEY } from '../../../../src/app/settings/name';

function fakeStorage(name?: string) {
  const data = new Map<string, string>();
  if (name !== undefined) data.set(NAME_KEY, name);
  return {
    data,
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

function setup(name?: string) {
  const storage = fakeStorage(name);
  const onResetProgress = vi.fn();
  const view = render(<SettingsMenu storage={storage} onResetProgress={onResetProgress} />);
  const open = () => fireEvent.click(screen.getByRole('button', { name: 'Configurações' }));
  return { ...view, storage, onResetProgress, open };
}

describe('SettingsMenu', () => {
  it('shows only the gear button at first', () => {
    setup();
    expect(screen.getByRole('button', { name: 'Configurações' })).toBeTruthy();
    expect(screen.queryByLabelText('Seu nome')).toBeNull();
  });

  it('opens the panel with the name field and the reset button', () => {
    const { open } = setup();
    open();
    expect(screen.getByLabelText('Seu nome')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Zerar progresso' })).toBeTruthy();
  });

  it('closes on a second click on the gear', () => {
    const { open } = setup();
    open();
    open();
    expect(screen.queryByLabelText('Seu nome')).toBeNull();
  });

  it('closes on Esc and on a click outside', () => {
    const { open } = setup();
    open();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByLabelText('Seu nome')).toBeNull();
    open();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByLabelText('Seu nome')).toBeNull();
  });

  it('does not close on a click inside the panel', () => {
    const { open } = setup();
    open();
    fireEvent.mouseDown(screen.getByLabelText('Seu nome'));
    expect(screen.getByLabelText('Seu nome')).toBeTruthy();
  });

  it('shows the saved name and saves what is typed, at once', () => {
    const { open, storage } = setup('Ana');
    open();
    const field = screen.getByLabelText('Seu nome') as HTMLInputElement;
    expect(field.value).toBe('Ana');
    fireEvent.change(field, { target: { value: 'Ana Maria' } });
    expect(storage.data.get(NAME_KEY)).toBe('Ana Maria');
    expect(field.maxLength).toBe(40);
  });

  it('asks before resetting, and does nothing until "Zerar" is clicked', () => {
    const { open, onResetProgress } = setup();
    open();
    fireEvent.click(screen.getByRole('button', { name: 'Zerar progresso' }));
    expect(screen.getByText('Tem certeza? Isso apaga todo o progresso.')).toBeTruthy();
    expect(onResetProgress).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Zerar' }));
    expect(onResetProgress).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Zerar progresso' })).toBeTruthy();
  });

  it('goes back to the plain button on Cancelar', () => {
    const { open, onResetProgress } = setup();
    open();
    fireEvent.click(screen.getByRole('button', { name: 'Zerar progresso' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(screen.getByRole('button', { name: 'Zerar progresso' })).toBeTruthy();
    expect(onResetProgress).not.toHaveBeenCalled();
  });

  it('forgets a pending question when the panel is closed and opened again', () => {
    const { open } = setup();
    open();
    fireEvent.click(screen.getByRole('button', { name: 'Zerar progresso' }));
    open();
    open();
    expect(screen.queryByText('Tem certeza? Isso apaga todo o progresso.')).toBeNull();
  });

  it('works with no storage', () => {
    render(<SettingsMenu storage={null} onResetProgress={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: 'Configurações' }));
    fireEvent.change(screen.getByLabelText('Seu nome'), { target: { value: 'Ana' } });
    expect((screen.getByLabelText('Seu nome') as HTMLInputElement).value).toBe('Ana');
  });
});
