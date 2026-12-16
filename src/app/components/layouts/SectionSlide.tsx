import { Footer } from './Footer';

// A slide with only a big title, to mark a new part of the deck.
export function SectionSlide({ title, footer }: { title: string; footer: string }) {
  return (
    <div className="slide slide-section">
      <h1 className="slide-section-title">{title}</h1>
      <Footer text={footer} />
    </div>
  );
}
