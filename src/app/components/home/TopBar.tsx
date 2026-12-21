import { Moon, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Theme } from '../../theme/theme';

// The top bar of the homepage (docs/specs/design/homepage.md): the short name in bold at the left,
// one tab per subject (the current one marked), and the theme button at the right. The theme button
// shows where a click goes, as on the slides.
export function TopBar({
  shortName,
  subjects,
  current,
  theme,
  onSelectSubject,
  onToggleTheme,
  settings,
}: {
  shortName: string;
  subjects: { folder: string; title: string }[];
  current: string;
  theme: Theme;
  onSelectSubject: (folder: string) => void;
  onToggleTheme: () => void;
  settings?: ReactNode; // the settings button and panel, shown before the theme button
}) {
  const toDark = theme === 'light';
  return (
    <header className="home-topbar">
      <span className="home-name">{shortName}</span>
      <nav className="home-tabs">
        {subjects.map((subject) => {
          const chosen = subject.folder === current;
          return (
            <button
              type="button"
              key={subject.folder}
              className={chosen ? 'home-tab home-tab-current' : 'home-tab'}
              aria-current={chosen ? 'true' : undefined}
              onClick={() => onSelectSubject(subject.folder)}
            >
              {subject.title}
            </button>
          );
        })}
      </nav>
      {settings}
      <button
        type="button"
        className="home-theme-button"
        aria-label={toDark ? 'Mudar para o tema escuro' : 'Mudar para o tema claro'}
        onClick={onToggleTheme}
      >
        {toDark ? <Moon /> : <Sun />}
      </button>
    </header>
  );
}
