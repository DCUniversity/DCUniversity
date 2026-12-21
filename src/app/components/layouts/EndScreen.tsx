import { Footer } from './Footer';

// A check mark in the accent color, drawn inline so it follows the theme.
function Check() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

// Shown after the last step of the last slide (docs/specs/design/slides.md): the deck title, a
// recap of what it covered, and the ways to go on. A click on it must not also move the deck, so
// it stops there.
export function EndScreen({
  title,
  summary,
  next,
  exercises,
  onRestart,
  homeHref = './',
  footer,
}: {
  title: string; // the deck title, as on the cover
  summary: string[]; // what the deck covered (from the index)
  next?: { title: string; href: string }; // the next deck, when there is one
  // The PDF of the deck's exercises (docs/specs/content/exercises-pdf.md) and the name to save it as.
  exercises?: { href: string; fileName: string };
  onRestart: () => void;
  homeHref?: string;
  footer: string;
}) {
  return (
    <div className="slide slide-end" onClick={(event) => event.stopPropagation()}>
      <h1 className="end-title">{title}</h1>
      <p className="end-intro">Você viu o que fica deste tópico:</p>
      <ul className="end-summary">
        {summary.map((sentence, index) => (
          <li key={index}>
            <Check />
            {sentence}
          </li>
        ))}
      </ul>
      <div className="end-actions">
        {next && (
          <a className="end-button end-button-filled" href={next.href}>
            Próximo: {next.title}
          </a>
        )}
        {exercises && (
          <a
            className="end-button end-button-outline"
            href={exercises.href}
            download={exercises.fileName}
          >
            Baixar exercícios
          </a>
        )}
        <button className="end-button end-button-outline" type="button" onClick={onRestart}>
          Recomeçar
        </button>
        <a className="end-button end-button-text" href={homeHref}>
          Voltar ao início
        </a>
      </div>
      <Footer text={footer} />
    </div>
  );
}
