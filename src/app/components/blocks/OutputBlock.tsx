// What a program prints: a plain box with the label "Saída" and one row per line, as written.
// An empty line keeps its height (data-empty), since the browser would otherwise collapse it.
export function OutputBlock({ lines }: { lines: string[] }) {
  return (
    <div className="slide-output">
      <div className="slide-output-label">Saída</div>
      {lines.map((line, index) => (
        <div className="slide-output-line" key={index} data-empty={line === '' ? 'true' : undefined}>
          {line}
        </div>
      ))}
    </div>
  );
}
