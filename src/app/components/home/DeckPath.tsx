import { Check, Lock } from 'lucide-react';
import type { Group } from '../../../types/content';
import { currentDeckIndex, isDone, isLocked } from '../../home/homeProgress';
import { formatAddress } from '../../navigation/address';
import type { Progress } from '../../progress/progress';

// The path of the homepage (docs/specs/design/homepage.md): the title of the chosen group, then its
// decks in one straight, centered column. Each deck is a round marker with its name below. A done
// deck has a filled marker with a check mark; the others show their number, and the first one not
// done has an accent outline. A marker opens its deck. A locked deck (the one before it is not done,
// unless `debug` is on) shows a lock instead of the number and opens nothing.
export function DeckPath({
  subject,
  level,
  group,
  progress,
  debug = false,
}: {
  subject: string; // folder names, for the address of each deck
  level: string;
  group: Group;
  progress: Progress;
  debug?: boolean;
}) {
  const next = currentDeckIndex(group, progress);
  return (
    <main className="home-path">
      <h1 className="home-group-title">{group.title}</h1>
      <div className="home-decks">
        {group.decks.map((deck, index) => {
          if (isLocked(group, index, progress, debug)) {
            return (
              <div className="home-deck home-deck-locked" key={deck.id}>
                <span className="home-marker home-marker-locked">
                  <Lock />
                </span>
                <span className="home-deck-name">{deck.title}</span>
              </div>
            );
          }
          const done = isDone(deck, progress);
          const classes = ['home-marker'];
          if (done) classes.push('home-marker-done');
          if (index === next) classes.push('home-marker-current');
          return (
            <a
              className="home-deck"
              key={deck.id}
              href={formatAddress({ subject, level, group: group.folder, deck: deck.file })}
            >
              <span className={classes.join(' ')}>{done ? <Check /> : index + 1}</span>
              <span className="home-deck-name">{deck.title}</span>
            </a>
          );
        })}
      </div>
    </main>
  );
}
