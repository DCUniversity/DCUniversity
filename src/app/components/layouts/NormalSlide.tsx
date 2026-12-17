import type { Block, Run } from '../../../types/slide';
import { BigText } from '../blocks/BigText';
import { Callout } from '../blocks/Callout';
import { Cards } from '../blocks/Cards';
import { CodeBlock } from '../blocks/CodeBlock';
import { ImageBlock } from '../blocks/ImageBlock';
import { LargeCode } from '../blocks/LargeCode';
import { List } from '../blocks/List';
import { Runs } from '../blocks/Runs';
import { Table } from '../blocks/Table';
import { Footer } from './Footer';

// One block of the body, drawn by its kind.
function BodyBlock({ block }: { block: Block }) {
  switch (block.kind) {
    case 'paragraph':
      return (
        <p className="slide-paragraph">
          <Runs runs={block.runs} />
        </p>
      );
    case 'list':
      return <List ordered={block.ordered} items={block.items} />;
    case 'table':
      return <Table header={block.header} rows={block.rows} />;
    case 'cards':
      return <Cards cards={block.cards} />;
    case 'callout':
      return <Callout type={block.type} paragraphs={block.paragraphs} />;
    case 'text':
      return <BigText paragraphs={block.paragraphs} />;
    case 'code':
      return <CodeBlock lines={block.lines} />;
    case 'large':
      return <LargeCode lines={block.lines} />;
    case 'image':
      return <ImageBlock alt={block.alt} src={block.src} />;
    case 'variables':
    case 'listDiagram':
    case 'dict':
    case 'stack':
      return null; // animations are read and checked (step 3f) but drawn in step 5
  }
}

// A normal slide: title, description under it, then the body (its blocks, in order).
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
        {props.body.map((block, index) => (
          <BodyBlock key={index} block={block} />
        ))}
      </div>
      <Footer text={props.footer} />
    </div>
  );
}
