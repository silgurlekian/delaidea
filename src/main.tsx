import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/ibm-plex-mono/500.css';
import './styles.css';
import { App } from './App';

const root = document.getElementById('root')!;
const Router = import.meta.env.MODE === 'demo' ? MemoryRouter : BrowserRouter;
const app = <Router><App /></Router>;

if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
