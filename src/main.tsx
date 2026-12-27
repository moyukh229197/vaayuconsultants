import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';

const root = document.getElementById('root')!;
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>;
const params = new URLSearchParams(location.search);
// Filtered links start with a different panel or enquiry form from the static page.
if (root.hasChildNodes() && !params.has('service') && !params.has('sector')) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
