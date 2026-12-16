import { Footer } from './Footer';

// A normal slide: title, description under it, then paragraphs.
export function NormalSlide(props: {
  title: string;
  description?: string;
  paragraphs: string[];
  footer: string;
}) {
  return (
    <div className="slide slide-normal">
      <h1 className="slide-title">{props.title}</h1>
      <div className="slide-body">
        {props.description && <p className="slide-description">{props.description}</p>}
        {props.paragraphs.map((paragraph, index) => (
          <p className="slide-paragraph" key={index}>
            {paragraph}
          </p>
        ))}
      </div>
      <Footer text={props.footer} />
    </div>
  );
}
