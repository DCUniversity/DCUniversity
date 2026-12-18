import type { Content, DeckEntry } from '../../types/content';

// Where a deck lives: its folders and file name, as in the content folder.
export interface DeckPath {
  subject: string;
  level: string;
  group: string;
  deck: string;
}

// A deck path, with the slide number when the address has one.
export interface Address extends DeckPath {
  slide?: number;
}

// The address of a deck, or of one of its slides (1 or more). 0 or less is the cover.
export function formatAddress(path: DeckPath, slide?: number): string {
  const parts = [path.subject, path.level, path.group, path.deck].map(encodeURIComponent);
  if (slide !== undefined && slide >= 1) parts.push(String(slide));
  return `#/${parts.join('/')}`;
}

// Reads what comes after the # of the page address. Anything that is not a deck path with an
// optional slide number gives undefined.
export function parseAddress(hash: string): Address | undefined {
  const text = hash.replace(/^#/, '').replace(/^\//, '').replace(/\/$/, '');
  const parts = text.split('/');
  if (parts.length !== 4 && parts.length !== 5) return undefined;
  let names: string[];
  try {
    names = parts.slice(0, 4).map(decodeURIComponent);
  } catch {
    return undefined; // a broken %-code
  }
  if (names.some((name) => name === '')) return undefined;
  const [subject, level, group, deck] = names;
  if (parts.length === 4) return { subject, level, group, deck };
  if (!/^[1-9]\d{0,8}$/.test(parts[4])) return undefined; // a whole number from 1
  return { subject, level, group, deck, slide: Number(parts[4]) };
}

export interface FoundDeck {
  deck: DeckEntry;
  path: DeckPath;
  slide?: number;
  // The next deck of the same group, for the end screen. The last deck of a group has none.
  next?: { title: string; href: string };
}

// The deck an address points to, or undefined when no deck has that path.
export function findDeck(content: Content, address: Address): FoundDeck | undefined {
  const group = content.subjects
    .find((subject) => subject.folder === address.subject)
    ?.levels.find((level) => level.folder === address.level)
    ?.groups.find((candidate) => candidate.folder === address.group);
  const index = group?.decks.findIndex((deck) => deck.file === address.deck) ?? -1;
  if (!group || index === -1) return undefined;
  const path = { subject: address.subject, level: address.level, group: address.group, deck: address.deck };
  const following = group.decks[index + 1];
  const next = following && {
    title: following.title,
    href: formatAddress({ ...path, deck: following.file }),
  };
  return { deck: group.decks[index], path, slide: address.slide, next };
}

// The address of the first deck of the content, or undefined when there is no deck at all.
export function firstDeckAddress(content: Content): string | undefined {
  for (const subject of content.subjects) {
    for (const level of subject.levels) {
      for (const group of level.groups) {
        if (group.decks.length > 0) {
          return formatAddress({
            subject: subject.folder,
            level: level.folder,
            group: group.folder,
            deck: group.decks[0].file,
          });
        }
      }
    }
  }
  return undefined;
}
