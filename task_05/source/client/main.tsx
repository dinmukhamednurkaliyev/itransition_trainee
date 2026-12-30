import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Application from './Application';
import './index.css';

createRoot(document.getElementById('application')!).render(
  <StrictMode>
    <Application />
  </StrictMode>,
);
