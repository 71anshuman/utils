import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';

const rootElement = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Routes are pre-rendered at build time (scripts/generate-routes-seo.js) so
// crawlers get real markup. That markup is captured from the live DOM, which
// merges adjacent text nodes, so React 18 cannot hydrate it cleanly. Render
// fresh instead: the output is identical, so there is no visible change.
rootElement.textContent = '';
createRoot(rootElement).render(app);

reportWebVitals();
