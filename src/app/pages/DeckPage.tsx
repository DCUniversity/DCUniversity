import { useEffect, useRef, useState } from 'react';
import type { DeckEntry } from '../../types/content';
import { ControlBar } from '../components/ControlBar';
import { CoverSlide } from '../components/layouts/CoverSlide';
import { EndScreen } from '../components/layouts/EndScreen';
import { NormalSlide } from '../components/layouts/NormalSlide';
import { SectionSlide } from '../components/layouts/SectionSlide';
import { SlideFrame } from '../components/layouts/SlideFrame';
import { clickGoesForward, hasSelectedText, moveForKey } from '../navigation/input';
import { back, COVER, forward, isEnd, openAt, type Position } from '../navigation/position';
import {
  loadProgress,
  openingSlide,
  recordVisit,
  saveProgress,
  type Progress,
} from '../progress/progress';
import { browserStorage, noStorage, type Store } from '../storage';
import type { Theme } from '../theme/theme';
import { ErrorPage } from './ErrorPage';

// Shows one deck. The student moves with clicks, keys and the control bar (position = slide and
// step), and the last slide reached is saved under the deck's id. `storage` is where progress is
// kept (null: nowhere). The theme and the way home belong to the whole site, so they come as props.
export function DeckPage({
  deck,
  footer,
  storage = browserStorage(),
  next,
  exercises,
  initialSlide,
  onSlideChange,
  theme = 'light',
  onToggleTheme = () => {},
  onHome = () => {},
}: {
  deck: DeckEntry;
  footer: string;
  storage?: Store | null;
  next?: { title: string; href: string }; // the next deck, for the end screen
  exercises?: { href: string; fileName: string }; // the exercises PDF, for the end screen
  initialSlide?: number; // from an address: the slide to open (0 is the cover); else the saved one
  onSlideChange?: (slide: number) => void; // told the slide on opening and after each move
  theme?: Theme;
  onToggleTheme?: () => void;
  onHome?: () => void; // the home button and Esc
}) {
  const store = storage ?? noStorage;
  const slides = deck.slides;
  const [position, setPosition] = useState<Position>(() =>
    openAt(initialSlide ?? openingSlide(loadProgress(store)[deck.id], slides.length), slides),
  );
  // The end screen keeps the address of the last slide.
  const shownSlide = Math.min(position.slide, slides.length);
  const selectedAtMouseDown = useRef(false);
  const hasError = deck.error !== undefined;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onHome();
        return;
      }
      if (hasError) return;
      const move = moveForKey(event);
      if (move === undefined) return;
      event.preventDefault(); // Space would scroll the page
      setPosition((current) => (move === 'forward' ? forward(current, slides) : back(current, slides)));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasError, slides, onHome]);

  useEffect(() => {
    if (position.slide < 1 || position.slide > slides.length) return;
    const progress: Progress = recordVisit(loadProgress(store), deck.id, position.slide, slides.length);
    saveProgress(store, progress);
  }, [position.slide, deck.id, slides.length, store]);

  useEffect(() => {
    onSlideChange?.(shownSlide);
  }, [shownSlide, onSlideChange]);

  if (deck.error) return <ErrorPage problem={deck.error} />;

  const onMouseDown = () => {
    selectedAtMouseDown.current = hasSelectedText(window.getSelection());
  };
  const onClick = () => {
    if (!clickGoesForward(selectedAtMouseDown.current, hasSelectedText(window.getSelection()))) {
      // A click on text that cannot be selected does not clear a selection by itself in a browser,
      // so clear it here; otherwise no later click could go forward. A selection made by this same
      // click (a drag or double click) is kept.
      const selection = window.getSelection();
      if (selectedAtMouseDown.current && hasSelectedText(selection)) selection?.removeAllRanges();
      selectedAtMouseDown.current = false;
      return;
    }
    setPosition((current) => forward(current, slides));
  };

  const slide = position.slide === 0 ? undefined : slides[position.slide - 1];

  return (
    <SlideFrame onClick={onClick} onMouseDown={onMouseDown}>
      <ControlBar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onHome={onHome}
        onBack={() => setPosition((current) => back(current, slides))}
        onForward={() => setPosition((current) => forward(current, slides))}
      />
      {isEnd(position, slides) && (
        <EndScreen
          title={deck.title}
          summary={deck.summary}
          next={next}
          exercises={exercises}
          footer={footer}
          onRestart={() => setPosition(COVER)}
        />
      )}
      {!isEnd(position, slides) && slide === undefined && (
        <CoverSlide
          title={deck.title}
          subtitle={deck.subtitle}
          authors={deck.authors}
          footer={footer}
        />
      )}
      {slide?.kind === 'section' && <SectionSlide title={slide.title} footer={footer} />}
      {slide?.kind === 'normal' && (
        <NormalSlide
          title={slide.title}
          description={slide.description}
          body={slide.body}
          footer={footer}
          step={position.step}
        />
      )}
    </SlideFrame>
  );
}
