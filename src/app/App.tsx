import { useCallback, useEffect, useState } from 'react';
import type { Content } from '../types/content';
import { findDeck, firstDeckAddress, formatAddress, parseAddress } from './navigation/address';
import { DeckPage } from './pages/DeckPage';
import { NotFoundPage } from './pages/NotFoundPage';

// The whole site: picks the page from the address (the part after #). Until the homepage exists
// (step 6), an empty address goes to the first deck.
export function App({ content, footer }: { content: Content; footer: string }) {
  const [hash, setHash] = useState(() => window.location.hash);
  // Counts the address changes made by the student (a pasted link, a link inside the site), so a
  // new address always opens afresh, even for the deck that is already open.
  const [changes, setChanges] = useState(0);

  const empty = hash === '' || hash === '#' || hash === '#/';
  const entry = empty ? firstDeckAddress(content) : hash;

  useEffect(() => {
    if (empty && entry !== undefined) window.history.replaceState(null, '', entry);
  }, [empty, entry]);

  useEffect(() => {
    const onHashChange = () => {
      setHash(window.location.hash);
      setChanges((count) => count + 1);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const address = entry === undefined ? undefined : parseAddress(entry);
  const found = address && findDeck(content, address);

  // Rewrites the address in place as the student moves: no new entry in the browser history.
  const path = found?.path;
  const onSlideChange = useCallback(
    (slide: number) => {
      if (path) window.history.replaceState(null, '', formatAddress(path, slide));
    },
    [path?.subject, path?.level, path?.group, path?.deck],
  );

  if (!found) return <NotFoundPage />;
  return (
    <DeckPage
      key={`${found.deck.id}:${changes}`}
      deck={found.deck}
      footer={footer}
      next={found.next}
      initialSlide={found.slide ?? 0}
      onSlideChange={onSlideChange}
    />
  );
}
