import type { Block, Run } from '../../../types/slide';
import { BigText } from '../blocks/BigText';
import { Callout } from '../blocks/Callout';
import { Cards } from '../blocks/Cards';
import { CodeBlock } from '../blocks/CodeBlock';
import { DictDiagram } from '../blocks/DictDiagram';
import { ImageBlock } from '../blocks/ImageBlock';
import { LargeCode } from '../blocks/LargeCode';
import { List } from '../blocks/List';
import { ListDiagram } from '../blocks/ListDiagram';
import { OutputBlock } from '../blocks/OutputBlock';
import { Runs } from '../blocks/Runs';
import { StackAnimation } from '../blocks/StackAnimation';
import { Table } from '../blocks/Table';
import { VariablesAnimation } from '../blocks/VariablesAnimation';
import { blockSteps } from '../../navigation/position';
import { Footer } from './Footer';

// One block of the body, drawn by its kind. `step` is how many of the block's own steps are done
// (undefined: all of them, the block is shown whole).
function BodyBlock({ block, step }: { block: Block; step?: number }) {
  switch (block.kind) {
    case 'paragraph':
      return (
        <p className="slide-paragraph">
          <Runs runs={block.runs} />
        </p>
      );
    case 'list':
      return <List ordered={block.ordered} items={block.items} shown={step} />;
    case 'table':
      return <Table header={block.header} rows={block.rows} />;
    case 'cards':
      return <Cards cards={block.cards} />;
    case 'callout':
      return <Callout type={block.type} paragraphs={block.paragraphs} />;
    case 'text':
      return <BigText paragraphs={block.paragraphs} />;
    case 'output':
      return <OutputBlock lines={block.lines} />;
    case 'code':
      return <CodeBlock lines={block.lines} steps={block.steps} step={step} />;
    case 'large':
      return <LargeCode lines={block.lines} />;
    case 'image':
      return <ImageBlock alt={block.alt} src={block.src} />;
    case 'variables':
      return <VariablesAnimation steps={block.steps} step={step} />;
    case 'listDiagram':
      return <ListDiagram steps={block.steps} step={step} />;
    case 'dict':
      return <DictDiagram steps={block.steps} step={step} />;
    case 'stack':
      return <StackAnimation steps={block.steps} step={step} />;
  }
}

const isCode = (block: Block | undefined) => block?.kind === 'code' || block?.kind === 'large';

// A normal slide: title, description under it, then the body (its blocks, in order). `step` is how
// many steps of the slide are done; the blocks use them top to bottom, each finishing before the
// next starts. Without `step`, the whole slide is shown.
export function NormalSlide(props: {
  title: string;
  description?: Run[];
  body: Block[];
  footer: string;
  step?: number;
}) {
  let used = 0;
  const stepFor = (block: Block): number | undefined => {
    if (props.step === undefined) return undefined;
    const own = blockSteps(block);
    const done = Math.min(Math.max(props.step - used, 0), own);
    used += own;
    return done;
  };
  // A block with no steps that comes after stepped blocks appears with their last step, so text
  // never shows before the list or code above it.
  const drawBlock = (block: Block, index: number) => {
    const before = used;
    const step = stepFor(block);
    const waiting = props.step !== undefined && blockSteps(block) === 0 && props.step < before;
    const drawn = <BodyBlock key={index} block={block} step={step} />;
    return waiting ? (
      <div key={index} className="slide-step-hidden slide-step-wrap">
        {drawn}
      </div>
    ) : (
      drawn
    );
  };
  return (
    <div className="slide slide-normal">
      <h1 className="slide-title">{props.title}</h1>
      <div className="slide-body">
        {props.description && (
          <p className="slide-description">
            <Runs runs={props.description} />
          </p>
        )}
        {props.body.map((block, index) => {
          const next = props.body[index + 1];
          // An output goes with the code right before it (drawn together with it, below).
          if (block.kind === 'output' && isCode(props.body[index - 1])) return null;
          if (isCode(block) && next?.kind === 'output') {
            // The code and its output, side by side when there is room (docs/specs/design/slides.md).
            return (
              <div key={index} className="slide-code-output">
                {drawBlock(block, index)}
                {drawBlock(next, index + 1)}
              </div>
            );
          }
          return drawBlock(block, index);
        })}
      </div>
      <Footer text={props.footer} />
    </div>
  );
}
