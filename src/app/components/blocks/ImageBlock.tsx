// An image, centered and scaled to fit the free space of the slide, keeping its proportions.
export function ImageBlock(props: { alt: string; src: string }) {
  return <img className="slide-image" src={props.src} alt={props.alt} />;
}
