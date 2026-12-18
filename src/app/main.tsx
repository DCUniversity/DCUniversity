import content from 'virtual:content';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import config from '../config.json';
import { App } from './App';
import './styles/fonts';
import './styles/theme.css';
import './styles/slides.css';
import './styles/errorPage.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App content={content} footer={config.footer} />
  </StrictMode>,
);
