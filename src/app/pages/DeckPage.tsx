import { useEffect, useRef, useState } from 'react';
import type { DeckEntry } from '../../types/content';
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
import { ErrorPage } from './ErrorPage';

type Store = Pick<Storage, 'getItem' | 'setItem'>;

// localStorage can be missing or blocked: then nothing is saved and the deck still works.
function browserStorage(): Store | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

const noStorage: Store = { getItem: () => null, setItem: () => {} };

// Shows one deck. The student moves with clicks and keys (position = slide and step), and the last
// slide reached is saved under the deck's id. `storage` is where progress is kept (null: nowhere).
export function DeckPage({
  deck,
  footer,
  storage = browserStorage(),
  next,
  initialSlide,
  onSlideChange,
}: {
  deck: DeckEntry;
  footer: string;
  storage?: Store | null;
  next?: { title: string; href: string }; // the next deck, for the end screen
  initialSlide?: number; // from an address: the slide to open (0 is the cover); else the saved one
  onSlideChange?: (slide: number) => void; // told the slide on opening and after each move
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
    if (hasError) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const move = moveForKey(event);
      if (move === undefined) return;
      event.preventDefault(); // Space would scroll the page
      setPosition((current) => (move === 'forward' ? forward(current, slides) : back(current, slides)));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasError, slides]);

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
      selectedAtMouseDown.current = false;
      return;
    }
    setPosition((current) => forward(current, slides));
  };

  const slide = position.slide === 0 ? undefined : slides[position.slide - 1];

  return (
    <SlideFrame onClick={onClick} onMouseDown={onMouseDown}>
      {isEnd(position, slides) && (
        <EndScreen
          title={deck.title}
          summary={deck.summary}
          next={next}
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
