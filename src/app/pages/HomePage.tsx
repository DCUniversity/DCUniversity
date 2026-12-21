import { useState } from 'react';
import type { Content } from '../../types/content';
import { DeckPath } from '../components/home/DeckPath';
import { LeftPanel } from '../components/home/LeftPanel';
import { TopBar } from '../components/home/TopBar';
import { loadView, resolveView, saveView, savedViewOf, type View } from '../home/lastView';
import { SettingsMenu } from '../components/home/SettingsMenu';
import { loadProgress, resetProgress } from '../progress/progress';
import { loadDebug, saveDebug } from '../settings/debug';
import { noStorage, type Store } from '../storage';
import type { Theme } from '../theme/theme';

// The homepage (docs/specs/design/homepage.md): the top bar, the left panel with the levels and
// groups of the chosen subject, the path of decks of the chosen group, and the footer. It opens on
// the subject and group the student last had open (saved under dcu.view), and remembers a new choice.
export function HomePage({
  content,
  siteName,
  shortName,
  storage,
  theme,
  onToggleTheme,
}: {
  content: Content;
  siteName: string;
  shortName: string;
  storage: Store | null;
  theme: Theme;
  onToggleTheme: () => void;
}) {
  const store = storage ?? noStorage;
  const [view, setView] = useState<View | undefined>(() =>
    resolveView(content, loadView(store)),
  );
  const [progress, setProgress] = useState(() => loadProgress(store));
  const [debug, setDebug] = useState(() => loadDebug(store));

  const show = (next: View | undefined) => {
    setView(next);
    const saved = next && savedViewOf(next);
    if (saved) saveView(store, saved);
  };

  return (
    <div className="home">
      <TopBar
        shortName={shortName}
        subjects={content.subjects}
        current={view?.subject.folder ?? ''}
        theme={theme}
        onSelectSubject={(folder) =>
          show(resolveView(content, { subject: folder, level: '', group: '' }))
        }
        onToggleTheme={onToggleTheme}
        settings={
          <SettingsMenu
            storage={storage}
            onResetProgress={() => {
              resetProgress(store);
              setProgress({});
            }}
            debug={debug}
            onDebugChange={(on) => {
              saveDebug(store, on);
              setDebug(on);
            }}
          />
        }
      />
      <div className="home-body">
        {view && (
          <LeftPanel
            levels={view.subject.levels}
            progress={progress}
            current={view.level && view.group && { level: view.level.folder, group: view.group.folder }}
            onSelectGroup={(level, group) =>
              show(resolveView(content, { subject: view.subject.folder, level, group }))
            }
          />
        )}
        {view?.level && view.group ? (
          <DeckPath
            subject={view.subject.folder}
            level={view.level.folder}
            group={view.group}
            progress={progress}
            debug={debug}
          />
        ) : (
          <main className="home-path">
            {!view && <p>Ainda não há conteúdo.</p>}
          </main>
        )}
      </div>
      <footer className="home-footer">{siteName}</footer>
    </div>
  );
}
