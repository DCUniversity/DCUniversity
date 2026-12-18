import { ArrowLeft, ArrowRight, House, Moon, Sun } from 'lucide-react';
import type { Theme } from '../theme/theme';
import { useIdle } from './useIdle';

const IDLE_MS = 2000;

// The shared bar at the bottom right of a slide: theme, home, back, forward
// (docs/specs/design/slides.md, Control icons). It fades when the mouse is idle. The theme button
// shows where a click goes: the moon in the light theme, the sun in the dark one.
export function ControlBar({
  theme,
  onToggleTheme,
  onHome,
  onBack,
  onForward,
}: {
  theme: Theme;
  onToggleTheme: () => void;
  onHome: () => void;
  onBack: () => void;
  onForward: () => void;
}) {
  const idle = useIdle(IDLE_MS);
  const toDark = theme === 'light';

  // A press on the bar must not count as a click on the slide behind it (which goes forward).
  return (
    <div
      className={idle ? 'control-bar control-bar-idle' : 'control-bar'}
      onClick={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="control-button"
        aria-label={toDark ? 'Mudar para o tema escuro' : 'Mudar para o tema claro'}
        onClick={onToggleTheme}
      >
        {toDark ? <Moon /> : <Sun />}
      </button>
      <button type="button" className="control-button" aria-label="Voltar ao início" onClick={onHome}>
        <House />
      </button>
      <button type="button" className="control-button" aria-label="Slide anterior" onClick={onBack}>
        <ArrowLeft />
      </button>
      <button type="button" className="control-button" aria-label="Próximo slide" onClick={onForward}>
        <ArrowRight />
      </button>
    </div>
  );
}
