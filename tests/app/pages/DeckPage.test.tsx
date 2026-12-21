import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { PROGRESS_KEY } from '../../../src/app/progress/progress';
import { DeckPage } from '../../../src/app/pages/DeckPage';
import type { DeckEntry } from '../../../src/types/content';

const run = (text: string) => ({ text, bold: false, italic: false, code: false });

const deck: DeckEntry = {
  id: 'abc123',
  file: 'tipos',
  title: 'Tipos',
  subtitle: 'Os tipos básicos',
  authors: 'Autores',
  summary: ['Primeiro ponto', 'Segundo ponto'],
  slides: [
    {
      kind: 'normal',
      title: 'Primeiro',
      description: [run('Descrição.')],
      body: [],
    },
    {
      kind: 'normal',
      title: 'Lista',
      body: [
        {
          kind: 'list',
          ordered: false,
          items: [
            { runs: [run('Um')], children: [] },
            { runs: [run('Dois')], children: [] },
          ],
        },
      ],
    },
    { kind: 'section', title: 'Seção' },
  ],
};

// A tiny stand-in for localStorage, so each test starts with nothing saved.
function fakeStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(PROGRESS_KEY, initial);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    saved: () => JSON.parse(data.get(PROGRESS_KEY) ?? '{}'),
  };
}

function setup(options: { storage?: ReturnType<typeof fakeStorage>; deck?: DeckEntry } = {}) {
  const storage = options.storage ?? fakeStorage();
  const view = render(<DeckPage deck={options.deck ?? deck} footer="Rodapé" storage={storage} />);
  return { ...view, storage, frame: view.container.querySelector('.slide-frame')! };
}

const title = () => screen.getByRole('heading').textContent;
const hiddenItems = (container: HTMLElement) =>
  container.querySelectorAll('li.slide-step-hidden').length;
// Clicks from the cover to the end screen: slide 1, list (step 0, 1, 2), the section, the end.
const clicksToEnd = 6;

describe('DeckPage', () => {
  it('starts on the cover', () => {
    setup();

    expect(title()).toBe('Tipos');
  });

  it('goes to the next slide on each click', () => {
    const { frame } = setup();

    fireEvent.click(frame);
    expect(title()).toBe('Primeiro');

    fireEvent.click(frame);
    expect(title()).toBe('Lista');
  });

  it('shows the steps of a slide one click at a time before moving on', () => {
    const { frame, container } = setup();
    fireEvent.click(frame); // slide 1
    fireEvent.click(frame); // slide 2, nothing revealed yet
    expect(hiddenItems(container)).toBe(2);

    fireEvent.click(frame);
    expect(title()).toBe('Lista');
    expect(hiddenItems(container)).toBe(1);

    fireEvent.click(frame);
    expect(hiddenItems(container)).toBe(0);

    fireEvent.click(frame);
    expect(title()).toBe('Seção');
  });

  it('opens an end screen after the last slide, and stays there when clicked again', () => {
    const { frame } = setup();
    for (let click = 0; click < clicksToEnd; click += 1) fireEvent.click(frame);

    expect(screen.getByRole('button', { name: 'Recomeçar' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Voltar ao início' })).toBeTruthy();

    fireEvent.click(frame);
    expect(screen.getByRole('button', { name: 'Recomeçar' })).toBeTruthy();
  });

  it('shows the deck title and summary on the end screen', () => {
    const { frame, container } = setup();
    for (let click = 0; click < clicksToEnd; click += 1) fireEvent.click(frame);

    expect(title()).toBe('Tipos');
    expect([...container.querySelectorAll('.end-summary li')].map((li) => li.textContent)).toEqual([
      'Primeiro ponto',
      'Segundo ponto',
    ]);
  });

  it('links the end screen to the exercises when they are given', () => {
    const view = render(
      <DeckPage
        deck={deck}
        footer="Rodapé"
        storage={fakeStorage()}
        exercises={{ href: './exercises/a/b/c/d.pdf', fileName: 'tipos-exercicios.pdf' }}
      />,
    );
    const frame = view.container.querySelector('.slide-frame')!;
    for (let click = 0; click < clicksToEnd; click += 1) fireEvent.click(frame);

    const link = screen.getByRole('link', { name: 'Baixar exercícios' });
    expect(link.getAttribute('href')).toBe('./exercises/a/b/c/d.pdf');
    expect(link.getAttribute('download')).toBe('tipos-exercicios.pdf');
  });

  it('links the end screen to the next deck when one is given', () => {
    const view = render(
      <DeckPage
        deck={deck}
        footer="Rodapé"
        storage={fakeStorage()}
        next={{ title: 'Nomes', href: './?deck=2' }}
      />,
    );
    const frame = view.container.querySelector('.slide-frame')!;
    for (let click = 0; click < clicksToEnd; click += 1) fireEvent.click(frame);

    expect(screen.getByRole('link', { name: 'Próximo: Nomes' }).getAttribute('href')).toBe(
      './?deck=2',
    );
  });

  it('restarts on the cover from the end screen, and the restart click does not also move on', () => {
    const { frame } = setup();
    for (let click = 0; click < clicksToEnd; click += 1) fireEvent.click(frame);

    fireEvent.click(screen.getByRole('button', { name: 'Recomeçar' }));

    expect(title()).toBe('Tipos');
  });

  describe('keys', () => {
    it('goes forward with the right arrow and with Space', () => {
      setup();

      fireEvent.keyDown(window, { key: 'ArrowRight' });
      expect(title()).toBe('Primeiro');

      fireEvent.keyDown(window, { key: ' ' });
      expect(title()).toBe('Lista');
    });

    it('goes back with the left arrow, a step at a time', () => {
      const { frame, container } = setup();
      fireEvent.click(frame);
      fireEvent.click(frame);
      fireEvent.click(frame); // list: 1 item shown

      fireEvent.keyDown(window, { key: 'ArrowLeft' });
      expect(hiddenItems(container)).toBe(2);

      fireEvent.keyDown(window, { key: 'ArrowLeft' });
      expect(title()).toBe('Primeiro');
    });

    it('goes back to the previous slide fully shown', () => {
      const { frame, container } = setup();
      for (let click = 0; click < 5; click += 1) fireEvent.click(frame); // on the section

      fireEvent.keyDown(window, { key: 'ArrowLeft' });

      expect(title()).toBe('Lista');
      expect(hiddenItems(container)).toBe(0);
    });

    it('stays on the cover when going back from it', () => {
      setup();

      fireEvent.keyDown(window, { key: 'ArrowLeft' });

      expect(title()).toBe('Tipos');
    });

    it('ignores other keys and shortcuts', () => {
      setup();

      fireEvent.keyDown(window, { key: 'a' });
      fireEvent.keyDown(window, { key: 'ArrowRight', ctrlKey: true });

      expect(title()).toBe('Tipos');
    });
  });

  describe('selecting text', () => {
    const select = (text: string) =>
      vi.spyOn(window, 'getSelection').mockReturnValue({
        isCollapsed: text === '',
        toString: () => text,
        removeAllRanges: () => {},
      } as Selection);

    it('does not go forward when a click ends with text selected', () => {
      const { frame } = setup();
      const spy = select('x = 1');

      fireEvent.mouseDown(frame);
      fireEvent.click(frame);

      expect(title()).toBe('Tipos');
      spy.mockRestore();
    });

    it('does not go forward when the click only clears a selection made before', () => {
      const { frame } = setup();
      const spy = select('x = 1');
      fireEvent.mouseDown(frame);
      spy.mockRestore();
      const cleared = select('');

      fireEvent.click(frame);

      expect(title()).toBe('Tipos');
      cleared.mockRestore();
    });

    // A browser does not clear a selection when the click lands on text that cannot be selected,
    // so the page has to clear it, or no later click could ever go forward.
    const selectInPage = () => {
      const range = document.createRange();
      range.selectNodeContents(document.body);
      window.getSelection()!.removeAllRanges();
      window.getSelection()!.addRange(range);
    };

    it('clears the selection when a click only comes to clear it', () => {
      const { frame } = setup();
      selectInPage();
      expect(window.getSelection()!.toString()).not.toBe('');

      fireEvent.mouseDown(frame);
      fireEvent.click(frame);

      expect(window.getSelection()!.toString()).toBe('');
      expect(title()).toBe('Tipos');
    });

    it('goes forward on the click after a selection was cleared by a click', () => {
      const { frame } = setup();
      selectInPage();
      fireEvent.mouseDown(frame);
      fireEvent.click(frame);

      fireEvent.mouseDown(frame);
      fireEvent.click(frame);

      expect(title()).toBe('Primeiro');
    });

    it('keeps a selection that was made by the drag of this same click', () => {
      const { frame } = setup();
      fireEvent.mouseDown(frame);
      selectInPage();

      fireEvent.click(frame);

      expect(window.getSelection()!.toString()).not.toBe('');
      expect(title()).toBe('Tipos');
      window.getSelection()!.removeAllRanges();
    });

    it('goes forward again on the next plain click', () => {
      const { frame } = setup();
      const spy = select('x = 1');
      fireEvent.mouseDown(frame);
      fireEvent.click(frame);
      spy.mockRestore();
      const cleared = select('');

      fireEvent.mouseDown(frame);
      fireEvent.click(frame);

      expect(title()).toBe('Primeiro');
      cleared.mockRestore();
    });
  });

  describe('opening from an address', () => {
    const saved = JSON.stringify({ abc123: { slide: 3, seen: [3], done: false } });
    const open = (initialSlide: number, onSlideChange?: (slide: number) => void) =>
      render(
        <DeckPage
          deck={deck}
          footer="Rodapé"
          storage={fakeStorage(saved)}
          initialSlide={initialSlide}
          onSlideChange={onSlideChange}
        />,
      );

    it('opens the slide of the address, not the saved one', () => {
      open(2);

      expect(title()).toBe('Lista');
    });

    it('opens the cover for 0, even when progress is saved', () => {
      open(0);

      expect(title()).toBe('Tipos');
    });

    it('opens the last slide when the number is past the end', () => {
      open(99);

      expect(title()).toBe('Seção');
    });

    it('saves a slide opened from an address as the last slide seen', () => {
      const storage = fakeStorage(saved);
      render(<DeckPage deck={deck} footer="Rodapé" storage={storage} initialSlide={1} />);

      expect(storage.saved().abc123.slide).toBe(1);
    });

    it('reports the slide on opening and after each move', () => {
      const seen: number[] = [];
      const view = open(1, (slide) => seen.push(slide));

      fireEvent.click(view.container.querySelector('.slide-frame')!);

      expect(seen[0]).toBe(1);
      expect(seen[seen.length - 1]).toBe(2);
    });

    it('reports the last slide, not a new number, on the end screen', () => {
      const seen: number[] = [];
      const view = open(3, (slide) => seen.push(slide));

      fireEvent.click(view.container.querySelector('.slide-frame')!);

      expect(screen.getByRole('button', { name: 'Recomeçar' })).toBeTruthy();
      expect(seen[seen.length - 1]).toBe(3);
    });

    it('reports 0 after a restart', () => {
      const seen: number[] = [];
      const view = open(3, (slide) => seen.push(slide));
      fireEvent.click(view.container.querySelector('.slide-frame')!);

      fireEvent.click(screen.getByRole('button', { name: 'Recomeçar' }));

      expect(seen[seen.length - 1]).toBe(0);
    });
  });

  describe('saved progress', () => {
    it('saves each slide reached, with the slides seen', () => {
      const { frame, storage } = setup();

      fireEvent.click(frame);
      fireEvent.click(frame);

      expect(storage.saved().abc123).toEqual({ slide: 2, seen: [1, 2], done: false });
    });

    it('does not save anything on the cover', () => {
      const { storage } = setup();

      expect(storage.saved()).toEqual({});
    });

    it('marks the deck done when its last slide is reached', () => {
      const { frame, storage } = setup();
      for (let click = 0; click < 5; click += 1) fireEvent.click(frame);

      expect(storage.saved().abc123.done).toBe(true);
    });

    it('opens on the saved slide, from its first step', () => {
      const saved = JSON.stringify({ abc123: { slide: 2, seen: [1, 2], done: false } });

      const { container } = setup({ storage: fakeStorage(saved) });

      expect(title()).toBe('Lista');
      expect(hiddenItems(container)).toBe(2);
    });

    it('opens on the last slide when the deck now has fewer slides', () => {
      const saved = JSON.stringify({ abc123: { slide: 9, seen: [9], done: false } });

      setup({ storage: fakeStorage(saved) });

      expect(title()).toBe('Seção');
    });

    it('keeps the progress of other decks', () => {
      const saved = JSON.stringify({ other: { slide: 4, seen: [4], done: true } });
      const { frame, storage } = setup({ storage: fakeStorage(saved) });

      fireEvent.click(frame);

      expect(storage.saved().other).toEqual({ slide: 4, seen: [4], done: true });
    });

    it('works when the browser gives no storage', () => {
      render(<DeckPage deck={deck} footer="Rodapé" storage={null} />);

      fireEvent.keyDown(window, { key: 'ArrowRight' });

      expect(title()).toBe('Primeiro');
    });
  });

  it('shows the error screen instead of the cover when the deck has an error', () => {
    const broken: DeckEntry = {
      ...deck,
      slides: [],
      error: { file: 'python/basic/variables/types.md', line: 4, column: 2, reason: 'Bad value.' },
    };

    setup({ deck: broken });

    expect(title()).toBe('This deck has an error');
    expect(screen.getByText('Bad value.')).toBeTruthy();
    expect(screen.queryByText('Tipos')).toBeNull();
  });

  it('does not move on a click or a key while the error screen is shown', () => {
    const broken: DeckEntry = { ...deck, slides: [], error: { file: 'a.md', reason: 'Why.' } };
    const { container } = setup({ deck: broken });

    fireEvent.click(container);
    fireEvent.keyDown(window, { key: 'ArrowRight' });

    expect(title()).toBe('This deck has an error');
  });
});
