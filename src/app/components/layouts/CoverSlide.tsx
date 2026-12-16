import { Footer } from './Footer';

// First slide of a deck: title, optional subtitle, authors.
export function CoverSlide(props: {
  title: string;
  subtitle?: string;
  authors: string;
  footer: string;
}) {
  return (
    <div className="slide slide-cover">
      <h1 className="slide-cover-title">{props.title}</h1>
      {props.subtitle && <p className="slide-subtitle">{props.subtitle}</p>}
      <div className="slide-authors">{props.authors}</div>
      <Footer text={props.footer} />
    </div>
  );
}
