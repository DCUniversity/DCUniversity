import { useState } from 'react';
import type { DeckEntry } from '../../types/content';
import { CoverSlide } from '../components/layouts/CoverSlide';
import { NormalSlide } from '../components/layouts/NormalSlide';
import { SectionSlide } from '../components/layouts/SectionSlide';
import { SlideFrame } from '../components/layouts/SlideFrame';

// Shows one deck. The cover is position 0; the deck's slides are 1 to n. A click goes forward.
export function DeckPage({ deck, footer }: { deck: DeckEntry; footer: string }) {
  const [position, setPosition] = useState(0);
  const goForward = () => setPosition((current) => Math.min(current + 1, deck.slides.length));

  const slide = position === 0 ? undefined : deck.slides[position - 1];

  return (
    <SlideFrame onClick={goForward}>
      {slide === undefined && (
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
          paragraphs={slide.paragraphs}
          footer={footer}
        />
      )}
    </SlideFrame>
  );
}
