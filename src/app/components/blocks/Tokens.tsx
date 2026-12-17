import type { CSSProperties } from 'react';
import type { CodeLine } from '../../../types/slide';

// The pieces of one code line, each with its light and dark color. The CSS picks the color of the theme.
export function Tokens({ line }: { line: CodeLine }) {
  return (
    <>
      {line.map((piece, index) => (
        <span
          className="token"
          key={index}
          style={{ '--light': piece.light, '--dark': piece.dark } as CSSProperties}
        >
          {piece.text}
        </span>
      ))}
    </>
  );
}
