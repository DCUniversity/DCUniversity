import content from 'virtual:content';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import config from '../config.json';
import { DeckPage } from './pages/DeckPage';
import './styles/fonts';
import './styles/theme.css';
import './styles/slides.css';
import './styles/errorPage.css';

// TEMPORARY (thin path, task 1.6): shows deck N of the first group, chosen with ?deck=N
// (default 1), so layouts can be compared. Removed when the homepage arrives in step 6.
// This is not the address handling of decks (that is decided in step 4).
const decks = content.subjects[0].levels[0].groups[0].decks;
const number = Number(new URLSearchParams(window.location.search).get('deck') ?? 1);
const deck = decks[number - 1] ?? decks[0];
const nextDeck = decks[decks.indexOf(deck) + 1];
const next = nextDeck && { title: nextDeck.title, href: `?deck=${decks.indexOf(nextDeck) + 1}` };

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DeckPage deck={deck} footer={config.footer} next={next} />
  </StrictMode>,
);
