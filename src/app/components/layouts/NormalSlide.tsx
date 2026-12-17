import type { Block, Run } from '../../../types/slide';
import { List } from '../blocks/List';
import { Runs } from '../blocks/Runs';
import { Footer } from './Footer';

// A normal slide: title, description under it, then the body (paragraphs and lists, in order).
export function NormalSlide(props: {
  title: string;
  description?: Run[];
  body: Block[];
  footer: string;
}) {
  return (
    <div className="slide slide-normal">
      <h1 className="slide-title">{props.title}</h1>
      <div className="slide-body">
        {props.description && (
          <p className="slide-description">
            <Runs runs={props.description} />
          </p>
        )}
        {props.body.map((block, index) =>
          block.kind === 'paragraph' ? (
            <p className="slide-paragraph" key={index}>
              <Runs runs={block.runs} />
            </p>
          ) : (
            <List key={index} ordered={block.ordered} items={block.items} />
          ),
        )}
      </div>
      <Footer text={props.footer} />
    </div>
  );
}
