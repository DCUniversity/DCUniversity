import { Check } from 'lucide-react';
import type { Level } from '../../../types/content';
import { groupPercent, levelPercent } from '../../home/homeProgress';
import type { Progress } from '../../progress/progress';

// The left panel of the homepage (docs/specs/design/homepage.md): every level of the chosen subject,
// each with its name, its percentage and a progress bar, and under it its groups (never decks). The
// chosen group is highlighted. A finished group shows a check mark instead of its percentage; a
// level always shows its percentage.
export function LeftPanel({
  levels,
  progress,
  current,
  onSelectGroup,
}: {
  levels: Level[];
  progress: Progress;
  current: { level: string; group: string } | undefined;
  onSelectGroup: (level: string, group: string) => void;
}) {
  return (
    <aside className="home-panel">
      {levels.map((level) => {
        const levelDone = levelPercent(level, progress);
        return (
          <section className="home-level" key={level.folder}>
            <div className="home-level-head">
              <span className="home-level-name">{level.title}</span>
              <span className="home-percent">{levelDone}%</span>
            </div>
            <div className="home-bar">
              <div className="home-bar-fill" style={{ width: `${levelDone}%` }} />
            </div>
            {level.groups.map((group) => {
              const chosen = current?.level === level.folder && current.group === group.folder;
              const groupDone = groupPercent(group, progress);
              return (
                <button
                  type="button"
                  key={group.folder}
                  className={chosen ? 'home-group home-group-current' : 'home-group'}
                  aria-current={chosen ? 'true' : undefined}
                  onClick={() => onSelectGroup(level.folder, group.folder)}
                >
                  <span>{group.title}</span>
                  {groupDone === 100 ? (
                    <Check className="home-group-check" />
                  ) : (
                    <span className="home-percent">{groupDone}%</span>
                  )}
                </button>
              );
            })}
          </section>
        );
      })}
    </aside>
  );
}
