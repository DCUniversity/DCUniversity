import { Footer } from './Footer';

// Shown after the last step of the last slide: a way home and a way to start the deck again.
// A click on its buttons must not also move the deck, so it stops there.
export function EndScreen({
  onRestart,
  homeHref = './',
  footer,
}: {
  onRestart: () => void;
  homeHref?: string;
  footer: string;
}) {
  return (
    <div className="slide slide-end" onClick={(event) => event.stopPropagation()}>
      <div className="end-actions">
        <a className="end-button" href={homeHref}>
          Voltar ao início
        </a>
        <button className="end-button" type="button" onClick={onRestart}>
          Recomeçar
        </button>
      </div>
      <Footer text={footer} />
    </div>
  );
}
