import content from 'virtual:content';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import config from '../config.json';
import { App } from './App';
import { browserStorage } from './storage';
import { applyTheme } from './theme/theme';
import { initialTheme } from './theme/useTheme';
import './styles/fonts';
import './styles/theme.css';
import './styles/slides.css';
import './styles/home.css';
import './styles/errorPage.css';

// Before the first draw, so the page never shows the wrong theme for a moment.
applyTheme(initialTheme(browserStorage()));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App content={content} footer={config.footer} shortName={config.shortName} />
  </StrictMode>,
);
