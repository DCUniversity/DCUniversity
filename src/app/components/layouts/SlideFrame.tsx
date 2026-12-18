import type { ReactNode } from 'react';

// Fills the window. The 1440×810 stage inside it is scaled to fit by the CSS (slides.css).
export function SlideFrame({
  children,
  onClick,
  onMouseDown,
}: {
  children: ReactNode;
  onClick?: () => void;
  onMouseDown?: () => void;
}) {
  return (
    <div className="slide-frame" onClick={onClick} onMouseDown={onMouseDown}>
      <p className="rotate-hint">Gire o celular para ler melhor os slides</p>
      <div className="slide-stage">{children}</div>
    </div>
  );
}
