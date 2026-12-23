import { useCallback, useEffect, useState } from 'react';
import type { Content } from '../types/content';
import { exerciseDownloadName, exerciseZipPath } from '../types/exerciseFile';
import { MotionRoot } from './animations/motionConfig';
import { findDeck, formatAddress, parseAddress } from './navigation/address';
import { DeckPage } from './pages/DeckPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { isLocked } from './home/homeProgress';
import { loadProgress } from './progress/progress';
import { loadDebug } from './settings/debug';
import { browserStorage, noStorage } from './storage';
import { useTheme } from './theme/useTheme';

// The whole site: picks the page from the address (the part after #). An empty address shows the
// homepage. `footer` is the site name, shown at the bottom of every page; `shortName` is the name at
// the left of the homepage top bar (the site name when not given).
export function App({
  content,
  footer,
  shortName = footer,
}: {
  content: Content;
  footer: string;
  shortName?: string;
}) {
  const [storage] = useState(browserStorage);
  const [theme, toggleTheme] = useTheme(storage);
  const [hash, setHash] = useState(() => window.location.hash);
  // Counts the address changes made by the student (a pasted link, a link inside the site), so a
  // new address always opens afresh, even for the deck that is already open.
  const [changes, setChanges] = useState(0);

  const homeAddress = hash === '' || hash === '#' || hash === '#/';
  const address = homeAddress ? undefined : parseAddress(hash);
  const found = address && findDeck(content, address);
  // A deck whose turn has not come (docs/specs/site/interactions.md, Deck lock) is not opened: the
  // homepage is shown in its place.
  const locked =
    found !== undefined &&
    isLocked(found.group, found.index, loadProgress(storage ?? noStorage), loadDebug(storage ?? noStorage));
  const empty = homeAddress || locked;

  useEffect(() => {
    if (locked) {
      window.history.replaceState(null, '', '#/');
      setHash('#/');
    }
  }, [locked]);

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash);
      setChanges((count) => count + 1);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Rewrites the address in place as the student moves: no new entry in the browser history.
  const path = found?.path;
  const onSlideChange = useCallback(
    (slide: number) => {
      if (path) window.history.replaceState(null, '', formatAddress(path, slide));
    },
    [path?.subject, path?.level, path?.group, path?.deck],
  );

  // The start of the site: the homepage.
  const goHome = useCallback(() => {
    window.location.hash = '#/';
  }, []);

  if (empty) {
    // Keyed by the number of address changes, so coming back from a deck shows fresh progress.
    return (
      <HomePage
        key={changes}
        content={content}
        siteName={footer}
        shortName={shortName}
        storage={storage}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }
  if (!found) return <NotFoundPage />;
  return (
    <MotionRoot>
      <DeckPage
        key={`${found.deck.id}:${changes}`}
        deck={found.deck}
        footer={footer}
        storage={storage}
        theme={theme}
        onToggleTheme={toggleTheme}
        onHome={goHome}
        next={found.next}
        exercises={{
          href: `./${exerciseZipPath(found.path, theme)}`, // the zip of the theme in use
          fileName: exerciseDownloadName(found.deck.title),
        }}
        initialSlide={found.slide}
        onSlideChange={onSlideChange}
      />
    </MotionRoot>
  );
}
