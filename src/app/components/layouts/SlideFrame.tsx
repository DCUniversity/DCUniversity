import type { ReactNode } from 'react';

// Fills the window. The 1440×810 stage inside it is scaled to fit by the CSS (slides.css).
export function SlideFrame({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <div className="slide-frame" onClick={onClick}>
      <div className="slide-stage">{children}</div>
    </div>
  );
}
