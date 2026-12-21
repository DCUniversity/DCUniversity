import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EndScreen } from '../../../../src/app/components/layouts/EndScreen';

const base = {
  title: 'Tipos de dados',
  summary: ['Todo valor tem um tipo', 'Como descobrir o tipo'],
  onRestart: () => {},
  footer: 'Rodapé',
};

describe('EndScreen', () => {
  it('shows the deck title as its heading', () => {
    render(<EndScreen {...base} />);

    expect(screen.getByRole('heading').textContent).toBe('Tipos de dados');
  });

  it('introduces the recap and lists each sentence of the summary, in order', () => {
    const { container } = render(<EndScreen {...base} />);

    expect(screen.getByText('Você viu o que fica deste tópico:')).toBeTruthy();
    const items = [...container.querySelectorAll('.end-summary li')];
    expect(items.map((item) => item.textContent)).toEqual([
      'Todo valor tem um tipo',
      'Como descobrir o tipo',
    ]);
  });

  it('puts a check mark on every sentence, hidden from screen readers', () => {
    const { container } = render(<EndScreen {...base} />);

    const marks = container.querySelectorAll('.end-summary li svg[aria-hidden="true"]');
    expect(marks).toHaveLength(2);
  });

  it('has no progress bar', () => {
    const { container } = render(<EndScreen {...base} />);

    expect(container.querySelector('[role="progressbar"]')).toBeNull();
    expect(screen.queryByText(/Slides vistos/)).toBeNull();
  });

  it('has a link to the next deck, named with its title', () => {
    render(<EndScreen {...base} next={{ title: 'Nomes de variáveis', href: './?deck=2' }} />);

    const link = screen.getByRole('link', { name: 'Próximo: Nomes de variáveis' });
    expect(link.getAttribute('href')).toBe('./?deck=2');
  });

  it('leaves out the next deck link when there is no next deck', () => {
    render(<EndScreen {...base} />);

    expect(screen.queryByRole('link', { name: /Próximo/ })).toBeNull();
  });

  it('links "Baixar exercícios" to the PDF, with the name to save it as', () => {
    render(
      <EndScreen
        {...base}
        exercises={{ href: './exercises/python/basic/x/types.pdf', fileName: 'tipos-exercicios.pdf' }}
      />,
    );

    const link = screen.getByRole('link', { name: 'Baixar exercícios' });
    expect(link.getAttribute('href')).toBe('./exercises/python/basic/x/types.pdf');
    expect(link.getAttribute('download')).toBe('tipos-exercicios.pdf');
    expect(link.className).toContain('end-button-outline');
  });

  it('leaves out the exercises link when the deck has no exercises', () => {
    render(<EndScreen {...base} />);

    expect(screen.queryByRole('link', { name: 'Baixar exercícios' })).toBeNull();
  });

  it('does not move the deck when the exercises link is clicked', () => {
    const onSlideClick = vi.fn();
    render(
      <div onClick={onSlideClick}>
        <EndScreen {...base} exercises={{ href: './x.pdf', fileName: 'x.pdf' }} />
      </div>,
    );

    fireEvent.click(screen.getByRole('link', { name: 'Baixar exercícios' }));

    expect(onSlideClick).not.toHaveBeenCalled();
  });

  it('has a home link and a restart button, home to ./ by default', () => {
    render(<EndScreen {...base} />);

    expect(screen.getByRole('link', { name: 'Voltar ao início' }).getAttribute('href')).toBe('./');
    expect(screen.getByRole('button', { name: 'Recomeçar' })).toBeTruthy();
  });

  it('links home to the given address', () => {
    render(<EndScreen {...base} homeHref="/inicio" />);

    expect(screen.getByRole('link', { name: 'Voltar ao início' }).getAttribute('href')).toBe(
      '/inicio',
    );
  });

  it('calls onRestart when the restart button is clicked', () => {
    const onRestart = vi.fn();
    render(<EndScreen {...base} onRestart={onRestart} />);

    fireEvent.click(screen.getByRole('button', { name: 'Recomeçar' }));

    expect(onRestart).toHaveBeenCalledTimes(1);
  });

  it('does not let a click on its buttons reach the slide behind it', () => {
    const onSlideClick = vi.fn();
    render(
      <div onClick={onSlideClick}>
        <EndScreen {...base} next={{ title: 'Outro', href: './' }} />
      </div>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Recomeçar' }));
    fireEvent.click(screen.getByRole('link', { name: 'Voltar ao início' }));
    fireEvent.click(screen.getByRole('link', { name: 'Próximo: Outro' }));

    expect(onSlideClick).not.toHaveBeenCalled();
  });

  it('shows the footer', () => {
    render(<EndScreen {...base} />);

    expect(screen.getByText('Rodapé')).toBeTruthy();
  });
});
